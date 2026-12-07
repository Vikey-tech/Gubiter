-- Public creator profiles, opt-in text posts, and owner reports/moderation.
-- Existing profiles remain private because is_public defaults to false.

ALTER TABLE public.profiles
    ADD COLUMN is_public boolean NOT NULL DEFAULT false;

CREATE POLICY "profiles_read_public"
ON public.profiles
FOR SELECT
TO anon, authenticated
USING (is_public);

CREATE POLICY "public_avatar_read_when_profile_is_public"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (
    bucket_id = 'profile-avatars'
    AND EXISTS (
        SELECT 1
        FROM public.profiles AS p
        WHERE p.id::text = split_part(storage.objects.name, '/', 1)
          AND p.avatar_path = storage.objects.name
          AND p.is_public
    )
);

CREATE TABLE public.gubiter_moderators (
    user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.gubiter_moderators ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.gubiter_moderators FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.gubiter_moderators TO authenticated;
CREATE POLICY "moderators_read_own_assignment"
ON public.gubiter_moderators
FOR SELECT
TO authenticated
USING (user_id = (SELECT auth.uid()));

-- Public publication is disabled until the owner configures a moderator.
CREATE TABLE public.gubiter_settings (
    id boolean PRIMARY KEY DEFAULT true CHECK (id),
    public_posting_enabled boolean NOT NULL DEFAULT false
);
INSERT INTO public.gubiter_settings (id, public_posting_enabled) VALUES (true, false);
ALTER TABLE public.gubiter_settings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.gubiter_settings FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.gubiter_settings TO anon, authenticated;
CREATE POLICY "public_can_read_posting_gate"
ON public.gubiter_settings
FOR SELECT
TO anon, authenticated
USING (true);

CREATE TABLE public.posts (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 1 AND 2000),
    visibility text NOT NULL DEFAULT 'private'
        CHECK (visibility IN ('private', 'public')),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.posts TO anon, authenticated;
GRANT INSERT (author_id, body, visibility) ON public.posts TO authenticated;
GRANT UPDATE (body, visibility) ON public.posts TO authenticated;
GRANT DELETE ON public.posts TO authenticated;

CREATE INDEX posts_public_created_at_idx
    ON public.posts (created_at DESC)
    WHERE visibility = 'public';
CREATE INDEX posts_author_created_at_idx
    ON public.posts (author_id, created_at DESC);

CREATE POLICY "posts_read_public"
ON public.posts
FOR SELECT
TO anon, authenticated
USING (
    visibility = 'public'
    AND EXISTS (
        SELECT 1 FROM public.profiles AS p
        WHERE p.id = posts.author_id AND p.is_public
    )
);
CREATE POLICY "posts_read_own"
ON public.posts
FOR SELECT
TO authenticated
USING (author_id = (SELECT auth.uid()));
CREATE POLICY "posts_insert_own"
ON public.posts
FOR INSERT
TO authenticated
WITH CHECK (
    author_id = (SELECT auth.uid())
    AND (
        visibility = 'private'
        OR (
            EXISTS (
                SELECT 1 FROM public.profiles AS p
                WHERE p.id = posts.author_id AND p.is_public
            )
            AND EXISTS (
                SELECT 1 FROM public.gubiter_settings AS s
                WHERE s.id AND s.public_posting_enabled
            )
        )
    )
);
CREATE POLICY "posts_update_own"
ON public.posts
FOR UPDATE
TO authenticated
USING (author_id = (SELECT auth.uid()))
WITH CHECK (
    author_id = (SELECT auth.uid())
    AND (
        visibility = 'private'
        OR (
            EXISTS (
                SELECT 1 FROM public.profiles AS p
                WHERE p.id = posts.author_id AND p.is_public
            )
            AND EXISTS (
                SELECT 1 FROM public.gubiter_settings AS s
                WHERE s.id AND s.public_posting_enabled
            )
        )
    )
);
CREATE POLICY "posts_delete_own"
ON public.posts
FOR DELETE
TO authenticated
USING (author_id = (SELECT auth.uid()));
CREATE POLICY "posts_delete_moderators"
ON public.posts
FOR DELETE
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.gubiter_moderators AS m
        WHERE m.user_id = (SELECT auth.uid())
    )
);

CREATE FUNCTION public.touch_post_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;
CREATE TRIGGER posts_touch_updated_at
BEFORE UPDATE ON public.posts
FOR EACH ROW EXECUTE FUNCTION public.touch_post_updated_at();

CREATE TABLE public.post_reports (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id uuid REFERENCES public.posts(id) ON DELETE SET NULL,
    reporter_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    reason text NOT NULL CHECK (reason IN ('spam', 'harassment', 'hate', 'sexual', 'harmful', 'other')),
    details text NOT NULL DEFAULT '' CHECK (char_length(details) <= 500),
    status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'dismissed', 'removed')),
    created_at timestamptz NOT NULL DEFAULT now(),
    reviewed_by uuid REFERENCES public.gubiter_moderators(user_id) ON DELETE SET NULL,
    reviewed_at timestamptz
);
ALTER TABLE public.post_reports ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.post_reports TO authenticated;
GRANT INSERT (post_id, reporter_id, reason, details) ON public.post_reports TO authenticated;
GRANT UPDATE (status, reviewed_by, reviewed_at) ON public.post_reports TO authenticated;
CREATE UNIQUE INDEX post_reports_one_per_user_idx
    ON public.post_reports (reporter_id, post_id)
    WHERE post_id IS NOT NULL;
CREATE INDEX post_reports_open_created_idx
    ON public.post_reports (created_at)
    WHERE status = 'open';

CREATE POLICY "reports_read_reporter_or_moderator"
ON public.post_reports
FOR SELECT
TO authenticated
USING (
    reporter_id = (SELECT auth.uid())
    OR EXISTS (
        SELECT 1 FROM public.gubiter_moderators AS m
        WHERE m.user_id = (SELECT auth.uid())
    )
);
CREATE POLICY "reports_insert_for_public_posts"
ON public.post_reports
FOR INSERT
TO authenticated
WITH CHECK (
    reporter_id = (SELECT auth.uid())
    AND post_id IS NOT NULL
    AND EXISTS (
        SELECT 1
        FROM public.posts AS p
        JOIN public.profiles AS creator ON creator.id = p.author_id
        WHERE p.id = post_reports.post_id
          AND p.visibility = 'public'
          AND creator.is_public
          AND p.author_id <> (SELECT auth.uid())
    )
);
CREATE POLICY "reports_update_moderators"
ON public.post_reports
FOR UPDATE
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.gubiter_moderators AS m
        WHERE m.user_id = (SELECT auth.uid())
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.gubiter_moderators AS m
        WHERE m.user_id = (SELECT auth.uid())
    )
    AND reviewed_by = (SELECT auth.uid())
);

-- Moderators can inspect only posts that have been reported, not private drafts.
CREATE POLICY "moderators_read_reported_posts"
ON public.posts
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.post_reports AS r
        WHERE r.post_id = posts.id
    )
    AND EXISTS (
        SELECT 1 FROM public.gubiter_moderators AS m
        WHERE m.user_id = (SELECT auth.uid())
    )
);

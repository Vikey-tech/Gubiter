-- Grant only the API roles required by the feed, then keep ownership in RLS.
GRANT SELECT ON public.profiles TO anon, authenticated;

REVOKE ALL ON public.posts FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.posts TO anon, authenticated;
GRANT INSERT (author_id, body, visibility) ON public.posts TO authenticated;
GRANT UPDATE (body, visibility) ON public.posts TO authenticated;
GRANT DELETE ON public.posts TO authenticated;

REVOKE ALL ON public.post_reports FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.post_reports TO authenticated;
GRANT INSERT (post_id, reporter_id, reason, details) ON public.post_reports TO authenticated;
GRANT UPDATE (status, reviewed_by, reviewed_at) ON public.post_reports TO authenticated;

CREATE INDEX post_reports_post_id_idx ON public.post_reports (post_id);
CREATE INDEX post_reports_reviewed_by_idx ON public.post_reports (reviewed_by);

DROP POLICY "profiles_read_own" ON public.profiles;
DROP POLICY "profiles_read_public" ON public.profiles;
CREATE POLICY "profiles_read_public_anon"
ON public.profiles FOR SELECT TO anon USING (is_public);
CREATE POLICY "profiles_read_own_or_public_authenticated"
ON public.profiles FOR SELECT TO authenticated
USING (id = (SELECT auth.uid()) OR is_public);

DROP POLICY "posts_read_public" ON public.posts;
DROP POLICY "posts_read_own" ON public.posts;
DROP POLICY "moderators_read_reported_posts" ON public.posts;
CREATE POLICY "posts_read_public_anon"
ON public.posts FOR SELECT TO anon
USING (
    visibility = 'public'
    AND EXISTS (
        SELECT 1 FROM public.profiles AS p
        WHERE p.id = posts.author_id AND p.is_public
    )
);
CREATE POLICY "posts_read_owner_public_or_reported_moderator"
ON public.posts FOR SELECT TO authenticated
USING (
    author_id = (SELECT auth.uid())
    OR (
        visibility = 'public'
        AND EXISTS (
            SELECT 1 FROM public.profiles AS p
            WHERE p.id = posts.author_id AND p.is_public
        )
    )
    OR (
        EXISTS (
            SELECT 1 FROM public.post_reports AS r
            WHERE r.post_id = posts.id
        )
        AND EXISTS (
            SELECT 1 FROM public.gubiter_moderators AS m
            WHERE m.user_id = (SELECT auth.uid())
        )
    )
);

DROP POLICY "posts_delete_own" ON public.posts;
DROP POLICY "posts_delete_moderators" ON public.posts;
CREATE POLICY "posts_delete_owner_or_moderator"
ON public.posts FOR DELETE TO authenticated
USING (
    author_id = (SELECT auth.uid())
    OR EXISTS (
        SELECT 1 FROM public.gubiter_moderators AS m
        WHERE m.user_id = (SELECT auth.uid())
    )
);

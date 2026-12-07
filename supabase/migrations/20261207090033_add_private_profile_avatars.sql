-- Store each account's avatar in a private, owner-scoped Storage path.
ALTER TABLE public.profiles
    ADD COLUMN avatar_path text,
    ADD CONSTRAINT profiles_avatar_path_owns_storage_path
        CHECK (avatar_path IS NULL OR avatar_path = id::text || '/avatar');

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'profile-avatars',
    'profile-avatars',
    false,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "profile avatars: owner can read"
ON storage.objects
FOR SELECT
TO authenticated
USING (
    bucket_id = 'profile-avatars'
    AND name = (SELECT auth.uid())::text || '/avatar'
);

CREATE POLICY "profile avatars: owner can upload"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'profile-avatars'
    AND name = (SELECT auth.uid())::text || '/avatar'
);

CREATE POLICY "profile avatars: owner can replace"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'profile-avatars'
    AND name = (SELECT auth.uid())::text || '/avatar'
)
WITH CHECK (
    bucket_id = 'profile-avatars'
    AND name = (SELECT auth.uid())::text || '/avatar'
);


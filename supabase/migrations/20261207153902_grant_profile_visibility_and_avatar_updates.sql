-- Allow authenticated owners to save the avatar path and public-profile flag.
-- Existing profiles_update_own RLS policy still restricts these updates by id.
GRANT UPDATE (avatar_path, is_public)
ON public.profiles
TO authenticated;

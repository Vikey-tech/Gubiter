-- New profiles set visibility explicitly to the private-by-default value.
GRANT INSERT (is_public)
ON public.profiles
TO authenticated;

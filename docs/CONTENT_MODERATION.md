# Public post moderation setup

Public posting should stay closed until the project owner assigns at least one trusted moderator.

1. In Supabase Dashboard, open **Authentication → Users** and copy the UUID for the owner account.
2. Open **SQL Editor** and run the following, replacing the placeholder with that UUID:

   ```sql
   INSERT INTO public.gubiter_moderators (user_id)
   VALUES ('<OWNER_AUTH_USER_UUID>')
   ON CONFLICT (user_id) DO NOTHING;
   ```

3. Enable public posting only after the moderator assignment succeeds:

   ```sql
   UPDATE public.gubiter_settings
   SET public_posting_enabled = true
   WHERE id = true;
   ```

4. Sign out and back in, then open the profile page. The **Moderation reports** link appears for an assigned moderator.

Only the database project owner can assign moderator access. End users cannot add themselves. Moderators can dismiss reports or remove reported posts; report records remain in the database after a post is removed. Users can report each public post once. Keep the number of moderators small and review reports regularly.

Public posting is disabled in the database by default, so the public feed cannot receive new posts until moderation is configured. Public profiles are opt-in and default to private. Public post text and a creator's photo become visible to anyone only when the owner enables public posting, the creator makes their profile public, and the creator publishes a post as public. Private posts are not shown publicly; moderators can inspect content attached to reports.

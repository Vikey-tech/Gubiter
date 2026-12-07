# Gubiter project status

Updated: 2026-12-07
Current phase: Phase 2 public profile and feed foundation; public publishing is safely gated pending moderator setup.

## Completed and checked in this repair
- Replaced the conflicting GET / catch-all with exact public page registrations. Server starts successfully.
- Homepage Login/Create Account links reach their real pages; Login remains visible at mobile widths.
- Removed invented view/follower counts; labelled design previews and unavailable controls. Footer placeholders are non-interactive coming-soon text.
- All five themes retained. Invalid/blocked local storage falls back safely; theme selection works without persistence when storage is blocked.
- Circular profile photo with a theme-matched metallic outer frame and slow shimmer/float animation; reduced-motion preferences are respected.
- Added private avatar uploads (JPEG/PNG/WebP, 5 MB maximum) using an owner-scoped Supabase Storage path and signed URLs. Hosted migration and private bucket policies were applied and read back for confirmation. Verified badges remain unimplemented.
- Expanded route regression checks and consolidated project documentation.

Earlier repair checks passed for Go, JavaScript, account mocks and browser navigation/theme flows. Those checks predate the creator/feed changes below and do not verify public post visibility, avatar access or moderation.

## Profile continuation (2026-12-07)
- Added an animated profile cover, theme-driven circular frame motion and a collapsible profile editor.
- Added accessible Posts, Liked and About tabs with honest empty states.
- Added `profiles.avatar_path` and a private `profile-avatars` bucket with owner-only read, upload and replace policies. The allowed path is `{auth.uid()}/avatar`; files are limited to JPEG, PNG or WebP and 5 MB.
- The migration was applied to the active hosted project after owner approval and verified with read-only schema and policy queries. A pre-existing leaked-password-protection advisor warning is unrelated to this change.
- Changes are in `feature/profile-star-animation` and draft PR #1; they are not on `main`.

## Public creator and text feed continuation (2026-12-07)
- Added opt-in public creator profiles and `/@username` pages. Profiles remain private by default; only username, display name, bio, avatar path and public posts are exposed by the public RLS rules.
- Added text posts up to 2,000 characters, private by default, with public/private controls, public creator cards and the homepage feed. Private posts are not shown publicly.
- Added one-report-per-user reporting, a moderator queue and post removal/dismissal. Moderators are assigned only by the project owner. Public publishing is database-disabled by default until moderator setup.
- Applied migrations `20261207141307_public_creator_feed_and_moderation` and `20261207141539_tighten_public_feed_grants_and_policies` to the hosted project. Read-only checks confirmed public read grants, no anonymous report access, no user access to moderator assignment/settings writes, RLS policies and the disabled posting gate. Security advisor still reports the existing leaked-password-protection warning; health advisor is clear. Performance advisor reports only unused indexes on the newly empty tables.
- Feed feature code is on `feature/public-creator-feed`, based on the profile branch. It is not deployed. Browser/end-to-end verification is outstanding.
- Diagnosed the avatar error: Storage accepted the JPEG, but authenticated users lacked column-level UPDATE permission for `profiles.avatar_path` (and INSERT/UPDATE permission for `is_public`). Applied migrations `20261207153935_grant_profile_visibility_and_avatar_updates` and `20261207154253_allow_profile_visibility_on_insert`. Confirmed the owner-scoped avatar object, linked it to the still-private profile, and verified the required column privileges. The image should appear after a page refresh; browser display verification remains outstanding.

## Existing implementation
Supabase signup/login/logout/recovery, private profile editing and private avatar storage are present. Profiles, posts, reports, settings and moderator assignments have RLS. Current live policies and cross-user isolation still need end-to-end testing.

## Outstanding
Real signup, inbox confirmation, reset, session persistence, profile save/reload and two-account isolation need an end-to-end test workflow. Public publishing needs the owner to assign the first moderator and enable the posting gate as described in `docs/CONTENT_MODERATION.md`. Browser checks for public/private profiles, posts, reports, avatar visibility, keyboard use and mobile layouts remain outstanding. Photo/video posts, search, playback, social actions, media processing, creator analytics, verification, payments/Premium, Vision HD, SMILES and full administration remain incomplete. Terms/privacy documents are not yet available. Readiness/API routes intentionally remain unavailable.

## Next task
Owner assigns a trusted moderator and enables public posting, then verify the signed-in public profile/feed/report workflow with two accounts. Next add photo posts and search. Do not apply the obsolete standalone SQL script.

## Working copy
Current branch: `feature/public-creator-feed`, based on the profile branch head. The profile UI remains in draft PR #1; this feed continuation is pushed on its own branch and is not merged to `main` or deployed. The hosted Supabase migrations are applied, but public publishing remains disabled. No other checkout was overwritten.

## Local test inbox preparation (2026-11-12)
Supabase CLI 3.1.0 and local confirmation/inbox configuration are prepared. Setup is blocked on Windows Linux support and Docker installation. The app still connects to hosted Supabase; local signup has not been tested. See docs/LOCAL_TEST_INBOX.md for the exact resume steps. Never push local test settings to the hosted project.

## Running-copy repair (2026-11-15)
The user was running an older checkout on port 8080: homepage account links pointed to #. Verified its owning Gubiter process, stopped only that process and started this repaired app folder. Browser checks confirmed Create Account now navigates to register.html and no browser errors were observed. No authentication events were returned by the last-24-hour logs query during diagnosis. This fixes access to the form; successful signup/email confirmation has not been established. Hosted email restrictions and incomplete local inbox setup remain. A Start Gubiter.cmd launcher in the parent workspace opens this exact app directory to avoid starting a different checkout.

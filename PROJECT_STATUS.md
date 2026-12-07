# Gubiter project status

Updated: 2026-12-07
Current phase: Phase 1 repair; foundation/accounts partially implemented.

## Completed and checked in this repair
- Replaced the conflicting GET / catch-all with exact public page registrations. Server starts successfully.
- Homepage Login/Create Account links reach their real pages; Login remains visible at mobile widths.
- Removed invented view/follower counts; labelled design previews and unavailable controls. Footer placeholders are non-interactive coming-soon text.
- All five themes retained. Invalid/blocked local storage falls back safely; theme selection works without persistence when storage is blocked.
- Connected the existing star frame to a square profile image area. Added a slow theme-matched metallic shimmer and float animation with reduced-motion support.
- Added private avatar uploads (JPEG/PNG/WebP, 5 MB maximum) using an owner-scoped Supabase Storage path and signed URLs. Hosted migration and private bucket policies were applied and read back for confirmation. Verified badges remain unimplemented.
- Expanded route regression checks and consolidated project documentation.

Validation: go test ./..., go vet ./..., both application JavaScript syntax checks, all 10 mocked account/profile tests and git diff --check passed. App starts at http://127.0.0.1:8080. Browser checks passed for account-page navigation, recovery missing-email feedback, signed-out profile redirect, all five theme selections and blue-theme persistence across reload. Homepage visually inspected at mobile (375px) and desktop (1280px) widths. No browser errors observed in the checked flows. Signed-in profile/frame visual verification remains outstanding. The new animation has not yet been checked in a browser across themes and screen sizes. The profile branch now also has keyboard-operable Posts, Liked and About tabs with honest empty states, plus a private avatar upload UI. Browser upload flow and cross-theme/screen-size checks remain outstanding.

## Profile continuation (2026-12-07)
- Added an animated profile cover, theme-driven star frame motion and a collapsible profile editor.
- Added accessible Posts, Liked and About tabs with honest empty states.
- Added `profiles.avatar_path` and a private `profile-avatars` bucket with owner-only read, upload and replace policies. The allowed path is `{auth.uid()}/avatar`; files are limited to JPEG, PNG or WebP and 5 MB.
- The migration was applied to the active hosted project after owner approval and verified with read-only schema and policy queries. A pre-existing leaked-password-protection advisor warning is unrelated to this change.
- Changes are in `feature/profile-star-animation` and draft PR #1; they are not on `main`.

## Existing implementation
Supabase signup/login/logout/recovery and private profile editing are present. Live project audit confirmed profiles with RLS enabled and its hosted migration; security/health advisors reported no findings. These are limited checks, not full security certification. Current live policies and cross-user isolation must still be tested independently.

## Outstanding
Real signup, inbox confirmation, reset, session persistence and profile save/reload need an end-to-end test account workflow. Public profiles, real content/feed/search, reels/playback, social actions, media processing, creator analytics, verification, payments/Premium, Vision HD, SMILES and administration are not complete. Terms/privacy documents are not yet available. Readiness/API routes intentionally remain unavailable.

## Next task
Verify real accounts and profile persistence using a development test account, including two-user access isolation. Then implement database-backed public profiles and a text/photo feed with honest empty states. Do not apply the obsolete standalone SQL script.

## Working copy
Repair branch: fix/startup-and-navigation, based on main commit 6bd87331ef18681f042ddada9b7822507c890ce8. This repair is local; no GitHub push, deployment or hosted database mutation was performed. The other VS Code checkout, if any, was not overwritten.

## Local test inbox preparation (2026-11-12)
Supabase CLI 3.1.0 and local confirmation/inbox configuration are prepared. Setup is blocked on Windows Linux support and Docker installation. The app still connects to hosted Supabase; local signup has not been tested. See docs/LOCAL_TEST_INBOX.md for the exact resume steps. Never push local test settings to the hosted project.

## Running-copy repair (2026-11-15)
The user was running an older checkout on port 8080: homepage account links pointed to #. Verified its owning Gubiter process, stopped only that process and started this repaired app folder. Browser checks confirmed Create Account now navigates to register.html and no browser errors were observed. No authentication events were returned by the last-24-hour logs query during diagnosis. This fixes access to the form; successful signup/email confirmation has not been established. Hosted email restrictions and incomplete local inbox setup remain. A Start Gubiter.cmd launcher in the parent workspace opens this exact app directory to avoid starting a different checkout.

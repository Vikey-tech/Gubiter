# Gubiter roadmap

Use GUBITER_MASTER_SPEC.md as the product specification. Code present is not equivalent to verified end-to-end behaviour.

1. Audit and repair: startup/navigation repaired; automated checks pass. Finish real account verification.
2. Architecture/database: retain Go and Supabase Auth/PostgreSQL. Establish reproducible migrations, access rules and server/client responsibilities.
3. Shared layout/themes: five themes retained; profile frame motion is implemented; finish visual checks for accessibility, signed-in profile and all themes.
4. Accounts/profiles: verify email flows, persistence, username uniqueness and isolation; private profile UI has accessible Posts/Liked/About tabs, an opt-in public setting and owner-managed text posts. Public creator pages and private avatar access are implemented; owner permissions for the avatar link and visibility fields are now fixed. Verify upload and signed-photo display in a browser. Account settings remain.
5. Homepage/feed: database-backed public text feed and creator cards are implemented behind RLS. Owner reporting and a moderator review queue are present. The database posting gate is off until the owner assigns a moderator and enables it. Next add photo posts, then search, pagination and the reels area.
6. Reels/playback: build real players after minimum upload/processing support exists.
7. Social: authorized likes/comments/replies/follows/saves/history/notifications.
8. Media: validated uploads, object storage, queues, FFmpeg renditions and failure recovery. Minimum media work may precede phase 6 because playback needs real assets.
9. Creator dashboard: analytics from actual events, content/comment management.
10. Verification: approved identity provider, consent/retention, validated callbacks and backend badges.
11. Premium: approved payment provider, confirmed events, expiry and Crystal-to-Gold downgrade.
12. Vision HD: measured video enhancement without invented detail claims.
13. SMILES: supported platform actions, consent-based voice and privacy controls.
14. Admin/moderation: roles, reports, audit logs and operational tools. Basic moderation must ship with public posting.
15. Security/testing: ongoing in every phase; finish performance, accessibility, backup/restore and abuse testing.
16. Deployment: staging acceptance, HTTPS, monitoring, production configuration and explicit owner approval.

Next milestone: a real user can confirm email, sign in, save/reload a private profile, sign out and recover access, while another user cannot access their private record. Next milestone after that: a genuine public feed with authorized creation and visibility enforcement.

## Local test inbox preparation (2026-11-12)
Supabase CLI 3.1.0 and local confirmation/inbox configuration are prepared. Setup is blocked on Windows Linux support and Docker installation. The app still connects to hosted Supabase; local signup has not been tested. See docs/LOCAL_TEST_INBOX.md for the exact resume steps. Never push local test settings to the hosted project.

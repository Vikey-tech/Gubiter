# Gubiter development instructions

Read GUBITER_MASTER_SPEC.md, PROJECT_STATUS.md and ROADMAP.md before work. Inspect the actual checkout and preserve uncommitted changes. Make a Git checkpoint or backup before major edits. Explain major architectural changes first.

Keep Go, plain HTML/CSS/JavaScript and the existing Supabase direction. Use Go formatting and small focused handlers/modules. Keep first-party browser logic in shared JavaScript, styling in shared CSS, and avoid inline scripts/styles incompatible with CSP. Preserve five themes and the circular profile photo with a theme-driven metallic circular frame. Honor reduced-motion preferences. Avatar uploads use a private Supabase Storage bucket and owner-scoped object policies; preserve the fixed `{auth.uid()}/avatar` path and signed URL flow. Keep upload limits/type validation aligned with the migration (5 MB, JPEG/PNG/WebP). Verification badges must be separate and backend-controlled.

Creator profiles are private by default. Public visibility is an owner choice enforced by RLS. Public posts require both a public profile and the database posting gate; keep that gate off until moderators are assigned. Reports must not expose reporters to creators, and moderators should only see content attached to reports. Keep email/Auth data private. Text posts are the first feed format; do not imply media posts or playback exist.

When adding a profile field written by browser code, include the minimal matching column-level INSERT/UPDATE grant in the migration as well as the owner RLS policy. Storage success does not imply the profile row was updated; surface separate feedback for the upload and profile-link steps.

Supabase Auth owns credentials. Never implement a parallel password store or treat editable user metadata as roles. Never expose service-role/secret keys. Enforce data access at the database/server, not just by hiding UI. Do not apply the obsolete migrations/000001_initial.sql to Supabase. Inspect current schema before database changes; preserve migrations and test ownership isolation.

Use accessible keyboard-operable profile tabs and honest empty states for unavailable content. Do not fabricate activity, analytics, verification, payments or provider success. Clearly label unavailable functions. Ask the owner before payments, external provider activation, production deployment or irreversible operations.

Run relevant checks from README.md. For UI changes verify desktop/mobile, keyboard navigation and all affected themes. Distinguish mocked tests from real account/email/database testing. Update all four project documents as progress changes; mark completed only with evidence. Do not push or deploy unless requested. Explain outcomes in plain language.

## Local test inbox preparation (2026-11-12)
Supabase CLI 3.1.0 and local confirmation/inbox configuration are prepared. Setup is blocked on Windows Linux support and Docker installation. The app still connects to hosted Supabase; local signup has not been tested. See docs/LOCAL_TEST_INBOX.md for the exact resume steps. Never push local test settings to the hosted project.

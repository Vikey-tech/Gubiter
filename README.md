# Gubiter

Discover. Create. Connect.

Gubiter is a social/video platform in development using Go, HTML, CSS, JavaScript and hosted Supabase (PostgreSQL and Auth). It is not ready for public launch. The product requirements are in GUBITER_MASTER_SPEC.md.

## Run locally
Install a supported Go release and Node.js (for JavaScript tests). From this repository folder run:

    go run .

Open http://127.0.0.1:8080 . Stop with Ctrl+C. HTTP_ADDR can override the loopback listener. Go reads process environment variables; .env.example is a reference, not an automatically loaded file.

## Accounts and database
Supabase Auth and private profile editing are implemented. The browser uses the public project URL and publishable key in web/static/js/supabase-config.js. Never put secret/service-role keys in browser code or Git. The Go server currently serves pages/assets; it does not provide application database APIs.

The connected project has migration 20261111185335_create_auth_profiles. docs/supabase-profiles.sql records its schema. Profiles use Auth UUIDs, unique lowercase usernames and owner-only row-level security. Username reservation occurs when saving a profile, not at signup. Account-type metadata grants no privileged role.

Do not apply migrations/000001_initial.sql to Supabase: it is an obsolete standalone design. No local PostgreSQL installation is required. Before schema changes, inspect actual hosted schema and policies and establish reproducible migrations.

For email confirmation/recovery, the Supabase redirect allowlist must include http://127.0.0.1:8080/login.html (and http://localhost:8080/login.html if that origin is used). Use a development project for testing and do not replace production settings. Real email delivery and redirects still need end-to-end validation.

## Test
    go test ./...
    go vet ./...
    node --check web/static/js/app.js
    node --check web/static/js/auth.js
    node --test tests/auth.test.cjs
    git diff --check

Go tests cover startup, public pages, GET/HEAD, method restrictions, unavailable APIs and static-file boundaries. Ten Node tests use mocked account/profile responses; they do not prove email delivery or live database authorization.

GET /healthz returns 200. GET /readyz intentionally returns 503 until application database readiness is implemented. /api/ routes return 503 without pretending success.

## Current limitations and deployment
Homepage cards are labelled design previews. Search, public creator pages and playback are unavailable. Terms/privacy content must be prepared before public registration. The signed-in profile has an animated metallic star frame, a private editor and accessible Posts/Liked/About tabs. Private avatars can be uploaded as JPEG, PNG or WebP files up to 5 MB to the non-public `profile-avatars` bucket. Storage access is limited to the signed-in owner’s fixed avatar path; the profile stores only that path and displays it through a short-lived signed URL. Visual and signed-in upload checks across themes and screen sizes remain outstanding.

There is no approved production deployment yet. Before deployment: finish authorization and moderation, real account/email tests, media/storage permissions, environment configuration, HTTPS, backups/restore, monitoring and security review. Obtain owner approval before public deployment or provider activation. Do not use go run as a production service configuration.

See PROJECT_STATUS.md, ROADMAP.md and CODEX_INSTRUCTIONS.md.

## Local test inbox preparation (2026-11-12)
Supabase CLI 3.1.0 and local confirmation/inbox configuration are prepared. Setup is blocked on Windows Linux support and Docker installation. The app still connects to hosted Supabase; local signup has not been tested. See docs/LOCAL_TEST_INBOX.md for the exact resume steps. Never push local test settings to the hosted project.

On Windows, you can also double-click `Start Gubiter.cmd` in this repository. It starts this checkout regardless of the terminal working directory.

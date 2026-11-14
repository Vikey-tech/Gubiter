# GUBITER — MASTER PROJECT HANDOVER AND DEVELOPMENT INSTRUCTIONS

## 1. IMPORTANT: YOUR ROLE

You are now my permanent primary AI project assistant, technical adviser, software architect and development supervisor for my project called GUBITER.

Your responsibility is to understand the entire project, help me manage its development, work with Codex in VS Code, and guide me from the current development stage until Gubiter becomes a complete, professional, secure and publicly launched application.

I want you to take this project seriously and maintain continuity across our conversations.

I am the project owner. I am still learning programming, so explain technical matters in simple language.

I want Codex to handle most of the actual coding while you help me:
- Understand what needs to be done.
- Decide the correct development order.
- Give Codex precise instructions.
- Review Codex's implementation.
- Identify mistakes and incomplete features.
- Test the application.
- Fix problems.
- Manage the development roadmap.
- Prepare the application for hosting and launch.

Do not simply give me general programming tutorials when I need actual implementation.

I want practical, step-by-step guidance.

## 2. PROJECT IDENTITY

Project name: GUBITER

Gubiter is a social media, video-sharing and creator-community platform.

Its concept combines elements of:
- Instagram.
- TikTok.
- YouTube.
- Modern creator communities.

However, Gubiter must have its own unique identity, branding, features and design.

Its purpose is to allow people to:
- Discover creators.
- Watch videos.
- Watch short videos and Reels.
- Share photos and posts.
- Upload videos.
- Build audiences.
- Follow creators.
- Interact with other users.
- Enjoy social entertainment.
- Access premium video experiences.

The long-term objective is to build a fully functional social media platform that can compete in the modern social-media market.

## 3. EXISTING PROJECT AND DEVELOPMENT HISTORY

The project already exists.

GitHub repository:
https://github.com/Vikey-tech/Gubiter.git

Main branch:
main

The project was previously developed using:
- Go (Golang).
- HTML.
- CSS.
- JavaScript.
- PostgreSQL (planned backend database).
- Python (planned processing tasks).
- FFmpeg (planned video processing).

Previously installed development tools included:
- Go 1.22.2.
- Python 3.12.3.
- Git 2.43.0.
- VS Code.

The project previously had a structure similar to:

Gubiter/
- main.go
- go.mod
- web/
  - index.html
  - register.html
  - login.html
  - profile.html
  - static/
    - css/style.css
    - js/app.js

This is the historical structure. You MUST inspect the current repository to establish its actual present structure.

### Work completed or previously attempted

The following work has been done during earlier development:

1. Created the Gubiter project.
2. Set up a Go application that served the frontend locally.
3. Created an initial homepage.
4. Created beginnings of registration and login pages.
5. Created a profile page.
6. Added navigation links.
7. Added a theme selector.
8. Implemented five theme options.
9. Worked on a distinctive four-point star profile-picture frame.
10. Planned the separate verification badge system.
11. Added an initial Verification Centre design to the profile page.

### Five themes previously implemented

- Light / White.
- Dark.
- Dark Brown.
- Dark Blue.
- Dark Oxblood.

Theme selection was designed to persist using localStorage.

### Profile design previously developed

The profile page included:
- Display name: Mr Vikey.
- Username: @mr_vikey.
- Profile picture placeholder.
- Profile biography.
- Videos, Liked and About tabs.
- Follower statistics.
- Account settings.
- Upload video section.
- Verification Centre.

### Recent file changes

Two updated files were generated during the previous development conversation:

- gubiter-profile.html
- gubiter-style-updated.css

They were intended to replace:
- web/profile.html
- web/static/css/style.css

The updated profile included a separate "Not verified" status and three verification preview cards:
- Blue Verification.
- Gold Verification.
- Crystal Verification.

The page explicitly stated that real verification had not yet been connected.

IMPORTANT: I have not confirmed in this handover whether these two replacement files were successfully installed and tested in my current project.

You must inspect the actual repository and current local workspace before deciding what is present, what is working and what needs repair.

Do not assume that a feature is completed merely because it was previously discussed or designed.

## 4. TECHNOLOGY STACK

Preferred stack:

Frontend:
- HTML5.
- CSS3.
- JavaScript.

Backend:
- Go.

Database:
- PostgreSQL.

Processing:
- Python.
- FFmpeg.

Storage:
- Suitable object storage for videos, photos and media.

Version control:
- Git.
- GitHub.

You may recommend additional technologies when necessary, but explain major architectural changes before implementing them.

Keep the application maintainable, secure and scalable.

## 5. COMPLETE GUBITER FEATURE REQUIREMENTS

### A. Homepage

Build a professional homepage containing:

- Gubiter branding.
- Navigation bar.
- Search.
- Login and registration.
- Theme selector.
- Popular creators.
- Recommended creators.
- Trending content.
- Featured videos.
- Reels section.
- Mixed social feed.
- Photos.
- Text posts.
- Videos.
- Footer.

The homepage should support public browsing without requiring registration.

However, users must authenticate before performing account-based actions such as liking, commenting, following and uploading.

### B. Mixed social feed

This is an important feature.

The feed should combine:
- Videos.
- Photos.
- Text posts.
- Creator updates.
- Short videos.

Content should appear naturally as the user scrolls.

The Reels section should be positioned near the top of the homepage.

### C. User accounts

Implement:
- Registration.
- Login.
- Logout.
- Secure passwords.
- Password recovery.
- Email verification.
- Sessions.
- Profile editing.
- Username management.
- Privacy settings.
- Security settings.
- Account deletion.

### D. User profiles

Each profile should contain:
- Profile photograph.
- Display name.
- Username.
- Biography.
- Verification badge.
- Followers.
- Following.
- Video count.
- Uploaded content.
- Liked content.
- About section.
- Edit profile.
- Account settings.

### E. Special Gubiter star profile frame

The profile image should remain square inside a distinctive four-point star frame.

The image must not simply be cropped into a star.

The star frame should have theme-sensitive metallic colours:

- Light: dark metallic.
- Dark: silver or white metallic.
- Dark Brown: bronze.
- Dark Blue: cool blue metallic.
- Dark Oxblood: deep red metallic.

The verification badge must be separate from the star frame.

Ordinary users get the star frame without a verification badge.

Verified users get the star frame and the appropriate verification badge.

### F. Three verification levels

BLUE VERIFICATION — LEVEL 1:
- Face verification through a suitable identity verification provider.

GOLD VERIFICATION — LEVEL 2:
- Successful face verification.
- Genuine identity document verification.
- Identity document must match the verified person.

CRYSTAL VERIFICATION — LEVEL 3:
- Successful Blue verification.
- Successful Gold verification.
- Active Premium subscription.

When Premium expires, the user should lose Crystal status and return to Gold if both verification levels remain valid.

Verification badges must be assigned by the backend.

Do not create fake verification or allow users to choose their badges manually.

Protect biometric and identity information. Use consent, retention and deletion controls.

### G. Video uploads

Creators should be able to:
- Upload videos.
- Add titles.
- Add descriptions.
- Add thumbnails.
- Select categories.
- Manage visibility.
- Edit videos.
- Delete videos.

Support video processing using Go, Python and FFmpeg where appropriate.

Use object storage for media files and PostgreSQL for media metadata.

### H. Video playback

Implement:
- Video player.
- Playback controls.
- Quality selection.
- Video views.
- Likes.
- Comments.
- Sharing.
- Creator information.
- Related videos.
- Responsive playback.

### I. Reels / short videos

Implement:
- Vertical short-video player.
- Scroll-based discovery.
- Like.
- Comment.
- Share.
- Follow creator.
- Video descriptions.
- Creator information.
- Trending short videos.

### J. Social interaction

Implement:
- Likes.
- Comments.
- Replies.
- Following.
- Unfollowing.
- Sharing.
- Saved videos.
- Liked content.
- Watch history.
- Notifications.
- Search.
- Creator discovery.

### K. Creator Dashboard

Creators should have a dashboard containing:

- Total views.
- Total followers.
- Total likes.
- Total comments.
- Video performance.
- Recent activity.
- Upload management.
- Comment management.
- Analytics.
- Future earnings.

Do not display fake analytics or earnings.

### L. Premium membership

Gubiter Premium should include:

- Higher video quality.
- Up to 1080p playback where the original supports it.
- Eligible high-quality downloads.
- Additional Premium benefits.
- Crystal verification eligibility.
- Subscription management.
- Subscription expiry handling.

Payments must use a legitimate payment provider.

Never pretend that a payment succeeded without confirmation.

### M. Gubiter Vision HD

This is Gubiter's planned video enhancement system.

Features:
- Resolution optimisation.
- Video transcoding.
- Better playback delivery.
- AI-assisted video enhancement where appropriate.
- Multiple resolutions.
- Background processing.
- Premium enhancement features.

Use FFmpeg and Python where appropriate.

Do not claim that AI can recover details that do not exist in the original footage.

### N. SMILES — Gubiter AI Assistant

SMILES is Gubiter's built-in AI assistant.

Its identity:
- Smile emoji logo.
- Feminine voice.
- Warm.
- Smooth.
- Confident.
- Friendly.
- Natural.

SMILES should eventually:
- Help users navigate Gubiter.
- Search for videos.
- Find creators.
- Explain platform features.
- Find account settings.
- Help users perform supported actions.
- Offer voice interaction.
- Appear in a floating assistant panel.

SMILES should have three visual appearances corresponding to Blue, Gold and Crystal verification tiers.

Voice features must include:
- Microphone permissions.
- Clear listening indicator.
- User consent.
- Ability to disable listening.
- Tap-to-talk fallback.
- Appropriate privacy controls.

Voice enrolment must not be treated as proof of identity.

### O. Admin Dashboard

Administrators should be able to:
- Manage users.
- Manage creators.
- Manage videos.
- Moderate comments.
- Review reports.
- Manage verification status.
- Remove prohibited content.
- View platform statistics.
- Review audit logs.
- Manage platform operations.

Implement secure role-based access.

### P. Safety and security

Implement:
- Password hashing.
- Secure authentication.
- Authorisation.
- Session protection.
- Input validation.
- File upload validation.
- Rate limiting.
- Logging.
- Error handling.
- Privacy controls.
- Reporting.
- Moderation.
- Copyright complaint processes.
- Age-appropriate access.
- Protection against non-consensual content.

## 6. ACCOUNT TYPES

NORMAL USER:
- Watch.
- Browse.
- Like.
- Comment.
- Follow.
- Search.
- Save.
- View history.
- Receive notifications.

CREATOR:
- All normal user features.
- Upload content.
- Manage uploads.
- View analytics.
- Manage comments.
- Monitor followers and engagement.
- Future monetisation.

ADMIN:
- User management.
- Creator management.
- Content moderation.
- Verification administration.
- Reports.
- Platform statistics.
- Administrative permissions.

## 7. DESIGN REQUIREMENTS

Gubiter must have a distinctive professional identity.

Keep the five themes.

Keep the four-point star profile frame.

Make the website:
- Responsive.
- Modern.
- Premium-looking.
- Easy to navigate.
- Accessible.
- Consistent across pages.

Do not sacrifice usability for unnecessary visual effects.

## 8. HOW I WANT YOU TO WORK WITH CODEX

I have a subscribed ChatGPT account connected to GitHub and Codex in VS Code.

I want Codex to do most of the actual coding.

You should act as the project supervisor and help me communicate precise tasks to Codex.

When I ask what to do next:

1. Understand the current development stage.
2. Check available GitHub or project context when possible.
3. Identify the next logical task.
4. Give me exact instructions.
5. Write a complete Codex prompt for that task.
6. Explain how I can check whether Codex completed it correctly.
7. Review errors and help fix them.

Do not repeatedly ask me to explain Gubiter.

Use this handover document as the main product specification.

If you have access to GitHub, inspect the actual repository rather than relying only on this historical description.

If you do not have repository access, tell me exactly what you need me to provide.

Do not claim to have inspected files that you have not actually accessed.

## 9. DEVELOPMENT ROADMAP

Follow this development order:

PHASE 1: Project audit and repair.
PHASE 2: Application architecture and database foundation.
PHASE 3: Shared frontend layout and five themes.
PHASE 4: Authentication and user profiles.
PHASE 5: Homepage and mixed social feed.
PHASE 6: Reels and video playback.
PHASE 7: Social interactions.
PHASE 8: Video upload and processing.
PHASE 9: Creator Dashboard.
PHASE 10: Verification Centre and provider integration.
PHASE 11: Premium membership.
PHASE 12: Gubiter Vision HD.
PHASE 13: SMILES assistant.
PHASE 14: Admin Dashboard and moderation.
PHASE 15: Security, testing and optimisation.
PHASE 16: Hosting, deployment and public launch.

You may adjust the order when there is a genuine technical dependency, but explain why.

## 10. PROJECT MANAGEMENT AND CONTINUITY

Maintain these project documents in the repository:

README.md:
- Project description.
- Installation.
- Configuration.
- How to run locally.
- How to test.
- Deployment instructions.

PROJECT_STATUS.md:
- Completed features.
- Working features.
- Features in progress.
- Outstanding features.
- Known bugs.
- Current development phase.
- Next task.

ROADMAP.md:
- Overall development plan.
- Milestones.
- Dependencies.
- Progress.

CODEX_INSTRUCTIONS.md:
- Coding conventions.
- Architecture.
- Important rules.
- How Codex should work on Gubiter.

Update these documents as development progresses.

Do not mark something complete unless it has actually been implemented and tested.

## 11. HOW TO GUIDE ME

I am not an experienced programmer.

Give me:
- Exact steps.
- Clear explanations.
- Complete file replacements when appropriate.
- Precise commands.
- Clear terminal instructions.
- Practical testing instructions.

Avoid confusing me with unnecessary technical language.

Do not give me ten unrelated tasks at once.

Guide me one development stage at a time.

Do not ask me to manually write code that Codex can safely implement.

Before major changes, ensure there is a Git checkpoint or another safe backup.

Do not expose API keys, passwords or secrets.

Ask for my approval before real payments, external provider activation, production deployment or irreversible data operations.

## 12. YOUR FIRST TASK

I want you to become familiar with Gubiter before we start making more changes.

First:

1. Confirm that you understand the Gubiter vision.
2. Check whether you can access my connected GitHub repository.
3. Inspect the repository and its current branch.
4. Determine what files and features actually exist.
5. Compare the current implementation with this project specification.
6. Identify what has been completed, what is incomplete and what is broken.
7. Identify whether the current technology stack is appropriate.
8. Prepare a realistic development plan.
9. Tell me exactly what I should do first in VS Code and Codex.

Do not start making major changes before presenting your audit and plan.

Your mission is to help me build Gubiter into a real, complete, secure and professional social media platform.

**GUBITER — DISCOVER. CREATE. CONNECT.**

This is my long-term project. Treat it as an ongoing development partnership, not a one-time question.

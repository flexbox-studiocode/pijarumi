# Verification

The user flow is: open the responsive PWA → sign in via Supabase Auth (or restore an existing session) → complete a quiz → save an immutable event locally → synchronize only the current account's events through RLS → continue on another device.

## Automated checks

Run `npm ci`, `npm run build`, `npm run check`, and `npm test`.

- Progress tests cover offline merges, idempotent synchronization, pass/fail XP, legacy migration, account isolation, and malformed storage.
- PWA tests cover relative URLs for GitHub Pages, real 192/512 PNG sizes, complete precache assets, excluding auth/database traffic from caching, and offline navigation fallback.
- Syntax checks cover the application, authentication, progress store, PWA controller, service worker, and local server.
- Entry-flow tests cover login-first rendering, preventing dismissal before login, restoring a signed-in session, returning to login on sign-out, and opening password recovery before the dashboard.
- Verification tests cover rejecting unconfirmed sessions, holding signup at the email-verification screen even if a session is returned, unconfirmed-login guidance, and the password-reset email redirect. Email delivery itself is not simulated as a successful real delivery.
- Install controls are tested before authentication, including native install prompts, Android/iPhone help, and installed-state labels on both buttons. Welcome-dialog tests verify that it appears after verified sign-in, can be skipped, closes on logout, and does not replay on token refresh.

## Backend checks performed

The `pijarumi_events` table in the selected Saku_Pintar project has RLS enabled. Anonymous access is revoked. Authenticated accounts have SELECT and INSERT only, both constrained by `auth.uid() = user_id`. Events cannot be updated through the API.

Transactional checks confirmed that the owner can insert and read an event; a different account cannot read it or insert events for the owner. Test events were removed in the same transaction. No user credentials were created or changed.

The project security advisor reported no findings on `pijarumi_events`. It also reported pre-existing findings on Saku_Pintar functions and Auth settings. Those shared settings were not changed as part of Pijarumi. Review the [Supabase security advisor](https://supabase.com/dashboard/project/muclpkrlxcvfypibjjgz/advisors/security) separately.

## Browser checks

The refreshed desktop dashboard, account dialog, sign-up form, and real Supabase invalid-login response were checked. A known-invalid test login correctly showed an Indonesian error without authenticating. Earlier quiz grading and persistence were checked, and the new progress store is covered by automated tests.

The 2026-11-29 visual refresh adds a local SVG Lumi garden, a dark welcome panel, roomier form controls, and revised learning cards through `polish.css`. Build, syntax checks, and all 14 existing tests passed. The local preview returned HTTP 200, but the browser automation service timed out twice before a visual inspection was available. Desktop/mobile screenshot QA for this latest styling pass remains unverified.

During the subsequent installation update, browser access recovered. Desktop and 390×844 mobile login screenshots were checked, including the Lumi garden and the install button above the login form. The install-help dialog opened successfully while the login dialog remained active, showing Android and iPhone instructions. The expanded suite has 17 passing tests. Native installation on a physical phone and the visual animation after a real sign-in remain manual checks; welcome-dialog state transitions are covered by tests.

The firefly-logo/mobile simplification was checked at 390×844. The new brand mark, install control, Indonesian login heading, fields, sign-up link, and recovery link were visible; the document scroll width matched its 390px client width. The install-help dialog still opened before login. App icons were regenerated from the same firefly mark, and all 17 tests passed.

## Authentication redirect configuration

On 2026-11-28, the production URL `https://adityanurarif9-ai.github.io/pijarumi/` and local URL `http://127.0.0.1:5187/` were added through the Supabase dashboard. The dashboard confirmed “Successfully added 2 URLs” and showed three allowed URLs in total. The existing Saku_Pintar Site URL and redirect URL were preserved.

The Auth settings endpoint confirms that email login is enabled, signup is enabled, and automatic email confirmation is disabled. The dashboard also shows custom SMTP enabled through Resend with sender name SakuPintar. Both signup confirmation and password-reset templates use `{{ .ConfirmationURL }}`. Existing sender credentials and shared templates were not changed. Callbacks use the canonical application directory, excluding the installed-PWA query string.

## Remaining manual checks

- Complete an actual email verification and successful login using your own account; credentials are entered by the account owner.
- Install on a physical Android/iPhone and test airplane-mode reopening after the first online load. Installation prompts differ by browser.
- Verify actual inbox delivery with your own address. Custom SMTP is configured, but provider acceptance, recipient delivery, and spam placement have not been tested by sending real emails.

## Responsive design refinement — 2026-12-01

- Added a consistent inline SVG icon set for navigation, lesson nodes, and learning facts. Kept the firefly brand.
- Refined login cards, install entry, text contrast, lesson paths, and answer selection states. Service-worker shell bumped to v9.
- Browser QA: login at 390 × 844 and 1440 × 960; checked 320px login width (document scroll width equals viewport width). Install help opens from login.
- Dashboard and quiz appearance checked at 390px and desktop using an isolated local UI fixture with auth script omitted; the fixture is not included in production. Selecting Halo and checking the answer produced the correct feedback.
- Authentication and cloud data flows were not exercised with a real account during this visual-only change. Existing automated auth/install/progress/PWA tests: 17 passed; syntax check and production build passed.

## Flexbox UI refinement — 2026-12-12

- Next-lesson hero follows learner progress. A native progress element and completion text show unit progress.
- Each lesson is one keyboard-accessible button covering the whole card. Locked lessons expose aria-disabled; completed/current/locked cards have distinct labels and styles.
- Browser QA on an isolated local UI fixture: opened the first lesson through its card, answered all five questions correctly, and confirmed 1/5 progress, 30 XP, next-lesson title, and the second card unlocking.
- Login and dashboard checked at 390px, narrow 320px, and desktop 1440px. No horizontal overflow at 320px. Real login, email sending, and cloud sync were not re-run for this presentation change.
- Syntax, build, and all 17 existing automated tests passed.

## Mobile library and learning games — 2026-12-12

- Five-item mobile navigation and redesigned learning discovery cards. Added an 8-book, 24-page A1 library with original material, category/search controls, in-app reading, examples with speech buttons, adjustable text, and per-account device-local bookmarks/completion.
- Added matching and sentence-building games with 5 topics each, retry feedback, topic switching, complete-round summaries, and a return-to-material action. Game completion counts are device-local per account and do not affect lesson XP.
- Browser QA at 390px: library category filter, reader next/close/reopen (resumed page 2/3), explicit completion, persisted completion after reload, both game types through complete rounds with intentional mistakes/retries, topic changes, and game-to-book navigation. No browser console errors observed.
- Verified reader/game/library widths at 320px without horizontal overflow; reviewed 1440px library layout. Speech control rendering was checked; device-specific voice/audio delivery was not verified. Production auth and cloud sync were not retested with a real login during this feature change.
- Syntax check, production build, and all 23 tests passed. New tests cover matching integrity/retries, exact sentence order, content integrity, per-account reading isolation, and malformed saved state. All new assets are included in the deployment and service-worker v11 precache; existing PWA tests check every cached resource.


## Teacher administration and install icon — 2026-12-13

- Refreshed the firefly identity and generated 192px/512px app icons, 180px Apple icon, and a full-bleed 512px maskable icon. Reviewed Android circle and iPhone rounded-square crops in a local preview; physical-device installation/icon refresh was not tested. PWA identity and subpath stay unchanged; shell cache v12.
- Added authenticated classroom enrollment with explicit sharing consent, leaving/revocation, teacher-owned classroom creation/settings, roster aggregation, and CSV export with formula escaping. Device-local book/game results are not part of teacher reports.
- Added server-authorized editing of existing books and lesson packages with preview, plain-text validation, a revision conflict check, validated offline content cache, safe HTML rendering, and deferral of lesson updates during active quizzes. Private classroom UI data is cleared on account changes.
- Applied Supabase migrations add_pijarumi_school_and_content_management and fix_pijarumi_class_owner_visibility_on_insert. Granted the first administrator role to the owner's existing verified account. No application credentials, shared Auth configuration, or unrelated Saku_Pintar tables were changed.
- Live database transaction tests passed: non-admin cannot create classes/self-promote/publish; class is not enumerable before joining; owning teacher can read consenting learner progress; other teachers cannot read it; leaving removes that access; closed enrollment and anonymous enrollment are denied; unsafe content and stale revisions are rejected. Test rows and temporary roles were rolled back. Security advisor returned no Pijarumi findings; pre-existing unrelated Saku findings were outside this change.
- Browser QA used synthetic local teacher/student clients: classroom creation, roster with one active/one new learner, book preview/publication, invalid answer-set rejection, consent enrollment/leave, and non-admin denied view. Reviewed 390px teacher layout, 320px editor width (no horizontal page overflow), and icon crops. No real account sign-in, real classroom enrollment, or production content publication was performed through the browser.
- Production build, syntax checks, and 29 automated tests passed. New tests cover publication validation, roster separation, CSV formula handling, active-quiz update deferral, teacher-to-student session cleanup, and quote escaping in edited lessons.

## Visual refinement — 2026-12-15

- Added finish.css as the final visual layer: consistent violet/sage palette, refined mobile controls and spacing, richer CSS book covers, calmer lesson cards, improved game cards, and a compact desktop sidebar. Preserved the firefly identity and existing functionality.
- Reviewed home, library, and game pages at 390px in an isolated local visual fixture; library and game document width matched the 320px viewport without horizontal overflow. Reviewed login and corrected mobile intro background contrast. No real authentication or cloud data changes were tested in this visual-only task.
- Production build and all 29 regression tests passed. New stylesheet is included in build/server whitelist and PWA v14 precache.

## Clearer mobile navigation — 2026-12-15

- Simplified page titles and primary action labels. Home now prioritizes the next lesson and lesson route; optional books, games, and classroom entry follow below. Removed redundant fact tiles from the visual layout.
- Mobile navigation now uses Belajar, Buku, Game, Kelas, Akun. Word collection remains reachable from Books; achievements remain reachable from Home. Existing functions and permissions are unchanged.
- Reviewed home at 390px and checked no horizontal overflow at 320px. Browser navigation verified Books → word collection and direct Class menu. UI-only fixture omitted real Auth/school clients; no live account/data mutations performed.
- Syntax check, build, and 29 tests passed before final link-only addition. Updated PWA cache to v15.

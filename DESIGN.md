# Pijarumi app interface

Nunito Sans is bundled locally under OFL. Green and lime surfaces, app navigation, compact cards, bottom-sheet readers and progressive disclosure support short learning sessions on phones and desktop.

Music and effects have independent persistent settings. Music requires a learner gesture, is opt-in, and pauses for speech or a backgrounded page. Native dialog focus handling and both system/in-app reduced-motion preferences are supported.

The curriculum includes 32 books and 54 assessed activities containing 204 questions. Graded books link directly to their assessed modules.

Build and validation: npm run check, npm run build, npm test. Deployment validation is recorded separately after release.

## Mobile companion refinement

The phone interface has compact icon shortcuts, a floating bottom navigation, smaller progress summaries, readable book covers and horizontal lesson cards. Lumi can be greeted directly from the home card.

Idle SVG motion uses transform and opacity only. IntersectionObserver enables it only for visible priority companions. Catalogue illustrations remain still; opening a dialog pauses covered companions. Background tabs, system reduced-motion and the in-app motion toggle pause idle movement. There is no animation-frame polling loop or additional image/video asset. Two lightweight files add approximately 16 KB before compression.

Browser checks covered 390px home/greeting, 320px library and lesson cards, dialog occlusion, reduced-motion and overflow. Narrow screen clientWidth and scrollWidth both measured 305px including the native scrollbar. Console error log was empty. Unit tests cover observer cleanup, reduced motion, dialog coverage and SVG input validation. These checks do not substitute for a physical-device battery or frame-rate benchmark.

## Phone login companion

The mobile login is a single compact card below a small brand/sound header. A reused SVG Lumi sits above the form and responds to a greeting tap. Install help follows the form; email/password fields use 16px text and clear touch targets. Login, signup and recovery states retain their existing authentication behaviour.

The companion uses the existing visibility-aware motion controller, so it pauses behind another dialog, offscreen, in a background tab or under reduced-motion preferences. No new audio, image, video, font or runtime dependency is added. Browser checks cover the actual login page at 390px, signup/recovery at 320px, greeting and dialog coverage. Both content width and dialog width measured 305px at 320px. No real credentials were entered or emails sent during UI checks.

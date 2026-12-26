# Pijarumi app interface

Nunito Sans is bundled locally under OFL. Green and lime surfaces, app navigation, compact cards, bottom-sheet readers and progressive disclosure support short learning sessions on phones and desktop.

Music and effects have independent persistent settings. Music requires a learner gesture, is opt-in, and pauses for speech or a backgrounded page. Native dialog focus handling and both system/in-app reduced-motion preferences are supported.

The curriculum includes 32 books and 54 assessed activities containing 204 questions. Graded books link directly to their assessed modules.

Build and validation: npm run check, npm run build, npm test. Deployment validation is recorded separately after release.

## Mobile companion refinement

The phone interface has compact icon shortcuts, a floating bottom navigation, smaller progress summaries, readable book covers and horizontal lesson cards. Lumi can be greeted directly from the home card.

Idle SVG motion uses transform and opacity only. IntersectionObserver enables it only for visible priority companions. Catalogue illustrations remain still; opening a dialog pauses covered companions. Background tabs, system reduced-motion and the in-app motion toggle pause idle movement. There is no animation-frame polling loop or additional image/video asset. Two lightweight files add approximately 16 KB before compression.

Browser checks covered 390px home/greeting, 320px library and lesson cards, dialog occlusion, reduced-motion and overflow. Narrow screen clientWidth and scrollWidth both measured 305px including the native scrollbar. Console error log was empty. Unit tests cover observer cleanup, reduced motion, dialog coverage and SVG input validation. These checks do not substitute for a physical-device battery or frame-rate benchmark.

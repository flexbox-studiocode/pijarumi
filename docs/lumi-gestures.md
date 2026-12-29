# Lightweight Lumi gestures

Lumi alternates a short wave and a curious head tilt on touch or keyboard activation. Eyes glance gently during idle, wings move and the shadow follows the hover. Mobile greeting controls are larger without increasing card heights; speech bubbles avoid the control.

Animation uses existing inline SVG, CSS transforms and opacity, with no new media or dependencies. Intersection visibility, open dialogs, page visibility and reduced-motion preferences pause the character. Pending gestures and timers are cancelled when paused or destroyed, and repeated taps replace the current gesture instead of queuing it. Unsupported IntersectionObserver keeps characters static.

Validated locally on mobile home at 390px and login at 320px, with no horizontal overflow. Wave/curious CSS gestures were observed after real UI clicks; opening the sound dialog paused the covered mascot. Automated lifecycle and repeated-touch regressions are in tests/mascot-life.test.cjs. Offline cache version: v31.

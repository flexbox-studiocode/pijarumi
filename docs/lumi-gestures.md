# Lightweight Lumi gestures

Lumi alternates a short wave and a curious head tilt on touch or keyboard activation. Eyes glance gently during idle, wings move and the shadow follows the hover. Mobile greeting controls are larger without increasing card heights; speech bubbles avoid the control.

Animation uses existing inline SVG, CSS transforms and opacity, with no new media or dependencies. Intersection visibility, open dialogs, page visibility and reduced-motion preferences pause the character. Pending gestures and timers are cancelled when paused or destroyed, and repeated taps replace the current gesture instead of queuing it. Unsupported IntersectionObserver keeps characters static.

Validated locally on mobile home at 390px and login at 320px, with no horizontal overflow. Wave/curious CSS gestures were observed after real UI clicks; opening the sound dialog paused the covered mascot. Automated lifecycle and repeated-touch regressions are in tests/mascot-life.test.cjs. Offline cache version: v31.

## Lesson outcomes

Core quizzes show a 50px companion on mobile. Correct answers trigger one small hop; incorrect answers trigger an encouraging head tilt. Completion shows a 1.8 second happy hop and wave for every completed attempt, including attempts that need revision. Adventure comprehension feedback and results also use Lumi. Outcome motion uses existing SVG/CSS and the same visibility/reduced-motion lifecycle; no new dependencies, audio, video, or particles.

Regression coverage checks correct/retry transitions, completion, unchanged XP/unlock rules, and adventure feedback. A complete local mobile lesson was exercised with one incorrect answer and four correct answers: 4/5, +25 XP, next lesson unlocked. Correct, retry, and completion animation names were observed in the rendered UI. At 320px the quiz was fixed to use flexible answer columns and a viewport-bounded dialog; scrollWidth equals clientWidth (285px).

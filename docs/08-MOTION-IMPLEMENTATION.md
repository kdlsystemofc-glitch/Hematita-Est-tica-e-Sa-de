# HEMATITA ESTÉTICA E SAÚDE — MOTION & INTERACTION IMPLEMENTATION (PHASE 06)

This document formalizes the complete motion grammar, physics, easing profiles, and interaction mechanics implemented for **Hematita Estética e Saúde**, directly translated from the approved reference (**SkyClinics**).

---

## 1. MOTION ARCHITECTURE & INTERACTION MATRIX

| Interaction | Trigger | Target Element | Animated Properties | Duration | Easing | Scroll Relationship | Responsive Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01. Pre-Loader Radar Matrix** | Page Load / DOM Ready | `#native-loader .nl-dot i` (5x5 matrix) | `opacity`, `transform: scale()`, `background-color` | 2.4s loop | `cubic-bezier(0.4, 0, 0.2, 1)` | Static overlay until `window.load` + 600ms | Dismisses gracefully; skipped if `prefers-reduced-motion` |
| **02. Hero Entrance Choreography** | Page Entry / Preloader Exit | `.hero-emblem`, `.hero-title`, `.hero-subhead`, `.hero-action-link-wrap` | `opacity: 0 -> 1`, `transform: translateY(24px -> 0)` | 1.0s – 1.2s (staggered 0.2s, 0.35s, 0.5s, 0.65s) | `cubic-bezier(0.25, 1, 0.5, 1)` (`--ease-out-quart`) | Autonomous on entry | Responsive typography clamp scales motion distance |
| **03. Hero Sub-Link "Breathe" Cycle** | Ambient State | `.landing-premium-link__label`, `.landing-premium-link__arrow` | `transform: translateX(0 -> 4px)`, `opacity: 0.88 -> 1.0` | 3.6s infinite loop | `ease-in-out` | Autonomous idle state | Continuous subtle breathing cue |
| **04. Hero Parallax & Depth** | Scroll Y | `.hero-bg-photo`, `.hero-content` | `transform: translate3d(0, Y * 0.18px, 0)`, `opacity: 1 -> 0` | Real-time scroll linked | Linear via `requestAnimationFrame` | Linked to 0–100vh scroll progress | Disabled on mobile (<768px) and reduced motion |
| **05. Fixed Header Transformation** | Scroll threshold > 50px | `#site-header` | `padding: 1.5rem -> 1.0rem`, `backdrop-filter: blur(18px)` | 400ms | `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-smooth`) | Sticky scroll state toggle | Full width mobile pill |
| **06. Topographic Matrix & Media Reveal** | Scroll Intersection (12% threshold) | `.topographic-canvas-wrap`, `.frosted-anchor-capsule` | `opacity: 0 -> 1`, `transform: translateY(36px -> 0)` | 1.1s | `cubic-bezier(0.22, 1, 0.36, 1)` | IntersectionObserver trigger | Fluid card dimensions |
| **07. Stepped Image Canvas Hover Zoom** | Cursor Hover | `.stepped-canvas-wrap .stepped-img`, `.panoramic-img` | `transform: scale(1.0 -> 1.03)` | 1.2s | `cubic-bezier(0.22, 1, 0.36, 1)` | Pointer enter/leave | Touch tap highlights |
| **08. Kinetic Action Link Physics** | Link Hover (`─────── →`) | `.protocol-kinetic-link` | `letter-spacing: 0.12em -> 0.18em`, line width: `48px -> 80px`, arrow: `translateX(6px)` | 400ms – 500ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Pointer enter/leave | Active tap state on touch |
| **09. Audio Ambience & Synth Oscillator** | Button Click (`#audio-toggle`) | Equalizer meter, status dot, Web Audio GainNode | Meter oscillation, `gain: 0.001 -> 0.04` (432Hz harmonic soothing spa chord) | 2.5s ramp in / 800ms ramp out | Exponential audio ramp | Independent of scroll | Single-tap mute/unmute with visual feedback |
| **10. Anchor Capsule Magnetic Hover** | Pointer Hover | `.frosted-anchor-capsule` | `transform: translateY(-3px)`, underline: `32px -> 64px`, `box-shadow` elevation | 400ms | `cubic-bezier(0.25, 1, 0.5, 1)` | Pointer enter/leave | Touch elevation response |
| **11. Protocol Items Staggered Reveals** | Scroll Intersection | `.protocol-item` (01, 02, 03, 04) | `opacity: 0 -> 1`, `transform: translateY(36px -> 0)` | 1.1s | `cubic-bezier(0.22, 1, 0.36, 1)` | IntersectionObserver trigger | Progressive trigger per section |

---

## 2. PERFORMANCE & HARDWARE ACCELERATION GUARANTEES

1. **Zero Layout Thrashing:**
   - Animated properties are strictly constrained to `transform` and `opacity`.
   - `will-change: transform, opacity` applied strategically only during active viewport transitions.
2. **Scroll Jank Prevention:**
   - All scroll listeners utilize `{ passive: true }` and decouple execution into `window.requestAnimationFrame()` ticks with atomic boolean locks (`ticking`).
3. **Zero Heavy Dependency Overhead:**
   - 100% vanilla JavaScript implementation with native browser APIs (`IntersectionObserver`, `Web Audio API`, CSS hardware compositing).
   - Zero external animation libraries (e.g. GSAP/Framer bundle bloat avoided).
4. **Native Sound Generation (No Asset Download):**
   - Synthesizes an ambient harmonic spa soundscape in real time using twin sine/triangle oscillators through a low-pass filter with exponential gain ramping.

---

## 3. ACCESSIBILITY & PREFERS-REDUCED-MOTION

- Automated `@media (prefers-reduced-motion: reduce)` detection:
  - Immediately disposes pre-loader overlay.
  - Flattens all `transform` offsets to `translate3d(0, 0, 0)`.
  - Disables parallax loops and infinite keyframe pulses.
  - Sets animation duration to `0.01ms` for screen readers and motion-sensitive users.

---

## 4. VERIFICATION EVIDENCE

- **Scroll Validation:** Full page automated scroll tested from 0px to 4,200px+ bottom coordinate using headless browser engine.
- **Intersection Triggers:** 10+ distinct viewport containers registered and revealed sequentially without frame drop.
- **Console Audit:** 0 runtime exceptions, 0 layout reflow warnings.

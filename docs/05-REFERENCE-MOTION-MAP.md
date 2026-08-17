# 05 — REFERENCE MOTION MAP: KINETIC & INTERACTION GRAMMAR
**Document Status:** Motion Architecture & Micro-Interactions Locked  
**Phase:** 02 — Deep Reference Reverse Engineering  
**Target Reference:** SkyClinics (`https://skyclinics.al/`)  
**Audit Date:** 2026-08-17  

---

## 1. MOTION GRAMMAR PHILOSOPHY

Motion in the reference is not decorative fluff; it is **spatial choreography** that provides depth, establishes hierarchy, and guides user attention through a calm, medical-luxury narrative.

In accordance with `@animejs-animation` and `@design-spells`, all animations are hardware-accelerated (utilizing `transform` and `opacity` exclusively) to maintain locked 60fps performance without layout shifts.

---

## 2. CHOREOGRAPHED MOTION LIFECYCLE

```
[01] PRE-PAINT & LOADER EXIT
     └─ 5×5 Concentric Dot Radar Grid Pulse → Exit Stagger Fade → Body Unveil
          ↓
[02] HERO ENTRANCE CHOREOGRAPHY
     └─ Staggered Fade-Up: Eyebrow (0ms) → Display Title (150ms) → Sub-Link (300ms) → Corner Controls (450ms)
          ↓
[03] SCROLL-DRIVEN PARALLAX & REVEALS
     └─ Topographic Mineral Particles Scale/Opacity Shift → Editorial Text Letter-Mask Reveal
          ↓
[04] ASYMMETRICAL PROTOCOL CONTAINER INTERACTIONS
     └─ Image Canvas Soft Zoom on Viewport Entry → Numeric Index Stamp Count-In
          ↓
[05] MICRO-INTERACTION & HOVER GRAMMAR
     └─ Line Links Extend (0% → 60%) → Pill Buttons Elevate → Audio Orb Equalizer Pulses
```

---

## 3. DETAILED MOTION MECHANISMS

### A. Pre-Loader: Expanding 5×5 Dot Radar Matrix
* **Structure:** A 5×5 grid of 5px circular dots centered on screen.
* **Timing & Delay:** Concentric Chebyshev rings expanding from center cell `(2,2)`:
  * Ring 0 (Center): Delay `0.0s`
  * Ring 1 (Inner 8 dots): Delay `0.3s`
  * Ring 2 (Outer 16 dots): Delay `0.6s`
* **Keyframe Behavior:** `scale(0.55) opacity(0.1)` → `scale(1.2) opacity(1)` → `scale(1.0) opacity(0.55)` over a 2.4s loop with cubic-bezier easing `cubic-bezier(0.4, 0, 0.2, 1)`.
* **Exit Transition:** GSAP/CSS smooth fade-out `opacity: 0; pointer-events: none` unveiling the pristine hero.

### B. Hero Kinetic Typography & Link Breathing
* **Brand Wordmark Entrance:** `translateY(24px) → translateY(0px)` with `opacity: 0 → 1` over 1000ms.
* **Secondary Link "Breathe" Cycle:**
  ```css
  @keyframes landing-link-breathe {
    0%, 100% { opacity: 0.88; transform: translateX(0); }
    50% { opacity: 1; transform: translateX(4px); }
  }
  ```
  Runs on a 3.6s infinite ease-in-out cycle to gently draw pointer focus.

### C. Kinetic Line-Tracked Action Links (`DISCOVER ─────── →`)
* **Base State:** Text with `letter-spacing: 0.05em`, horizontal line width at `0%`, arrow at `translateX(0)`.
* **Hover State:**
  * Letter-spacing widens to `0.18em` over 500ms `cubic-bezier(0.22, 1, 0.36, 1)`.
  * Underline expands smoothly: `width: 60%; left: 20%; opacity: 0.6`.
  * Arrow translates right by `+6px`.

### D. Pill Button Hover Physics (*"Agendar Consulta"*)
* **Base State:** Solid mineral slate background, white text, 4px border radius, crisp typography.
* **Hover State:** Letter-spacing widens to `0.18em`, subtle scale `1.02`, elevation drop-shadow `0 8px 24px rgba(42, 45, 48, 0.15)`.

### E. Audio Ambience Equalizer Orb
* **Base State:** 58px × 38px pill capsule containing a 3-bar animated audio equalizer and pulsing status indicator dot.
* **Equalizer Animation:** 3 vertical bars oscillating with staggered delays (`0s`, `0.15s`, `0.30s`) on a 1.15s infinite loop:
  ```css
  @keyframes videoAudioMeter {
    0%, 100% { transform: scaleY(0.4); opacity: 0.45; }
    50% { transform: scaleY(1.0); opacity: 1.0; }
  }
  ```
* **Status Dot Pulse:** Radial glow blooming `0 0 10px rgba(194, 24, 91, 0.45)` on a 1.6s loop.

### F. Accessibility & Reduced Motion
* `@media (prefers-reduced-motion: reduce)`: All infinite keyframe loops, translation distances, and parallax calculations are immediately disabled, replacing motion with instant opacity transitions.

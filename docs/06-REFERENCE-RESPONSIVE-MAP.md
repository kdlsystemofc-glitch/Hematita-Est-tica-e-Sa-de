# 06 — REFERENCE RESPONSIVE MAP: MULTI-VIEWPORT ARCHITECTURE
**Document Status:** Responsive Geometry & Breakpoint Logic Locked  
**Phase:** 02 — Deep Reference Reverse Engineering  
**Target Reference:** SkyClinics (`https://skyclinics.al/`)  
**Audit Date:** 2026-08-17  

---

## 1. RESPONSIVE DESIGN PHILOSOPHY

In accordance with MANIFESTO.md Rule #14:
> *"Mobile is not simply desktop columns → `flex-direction: column`. Preserve narrative order, dominant visual element, typography importance, interaction clarity, image impact, and spacing rhythm."*

The reference adapts its complex stepped shapes, monumental headlines, and floating glass containers into highly tactile, vertically balanced mobile screens that feel native and intentional.

---

## 2. BREAKPOINT MATRIX & GEOMETRY TOKENS

| Breakpoint Tier | Viewport Width | Container Width | Section Vertical Padding | Typography Display Scale |
| :--- | :---: | :---: | :---: | :---: |
| **Desktop Ultra** | ≥ 1440px | 1280px / Fluid | 180px – 220px | 48px – 64px |
| **Desktop Standard** | 1024px – 1439px | 1024px – 1200px | 140px – 180px | 40px – 52px |
| **Tablet Portrait** | 768px – 1023px | 720px – 900px | 100px – 140px | 32px – 42px |
| **Mobile Standard** | 360px – 767px | 92vw (Fluid) | 64px – 96px | 26px – 34px |

---

## 3. SCENE-BY-SCENE RESPONSIVE ADAPTATION

```
┌────────────────────────────────────────────────────────────────────────┐
│                        DESKTOP (≥1024px) vs MOBILE (≤768px)            │
├───────────────────────────────────┬────────────────────────────────────┤
│ DESKTOP ARCHITECTURE              │ MOBILE ADAPTATION                  │
│ • Floating top-right nav bar      │ • Persistent bottom pill / drawer  │
│ • Centered hero with dual corners │ • Centered stacked hero + tap CTAs │
│ • Asymmetrical stepped canvases   │ • High-impact portrait card aspect │
│ • 2-Column booking + 3D Map       │ • Tabbed / stacked conversion flow │
└───────────────────────────────────┴────────────────────────────────────┘
```

### A. Navigation & Header
* **Desktop (≥1024px):** Fixed top glass bar with text links (`CLINICAL SYSTEMS`, `THE EXPERIENCE`, `PARTNERS`) and solid pill button (`AGENDAR CONSULTA`).
* **Mobile (<768px):** Clean minimal top bar showing only the brand logo and a compact WhatsApp trigger icon, preserving viewport vertical space. Navigation menu collapses into a full-screen frosted glass overlay or sticky bottom-bar action.

### B. Hero Viewport
* **Desktop:** Full 100vh height. Panoramic environmental background with ample negative space. Dual corner anchors: Bottom-left scroll prompt + Bottom-right audio orb.
* **Mobile:** Full 100lvh (`100svh`) with safe-area insets (`env(safe-area-inset-bottom)`). The brand wordmark scales gracefully to `32px` with proportional letter-spacing (`0.15em`), ensuring the title fits on one line without awkward word breaks. Audio toggle compacts to a 24px micro-orb or anchors into the floating bar.

### C. Editorial Manifesto (*Our Approach*)
* **Desktop:** Centered display text across 2–3 lines, with 180px top/bottom whitespace.
* **Mobile:** Text width set to `90vw`, font size adjusted to `24px` with `1.4` line-height. Whitespace reduced to `80px` to maintain scroll momentum without causing visual fatigue.

### D. Asymmetrical Protocol Sequence (01–04)
* **Desktop:** 
  * Protocol 01: Left stepped image canvas (width 45%) + Right content stack (width 45%).
  * Protocol 02: Full-width monumental landscape image (width 90%) + Lower 2-column split.
  * Protocol 03: Inverted (Left content stack + Right stepped canvas).
  * Protocol 04: Left square canvas + Right content stack.
* **Mobile:**
  * The stepped polygon masks adapt into 4:5 or 1:1 rounded portrait cards to maximize image clarity on small vertical screens.
  * Number stamps (`01`, `02`, `03`, `04`) remain anchored at the top-left of each module as primary orientation markers.
  * Action links (`DISCOVER ─────── →`) maintain full tap targets (`min-height: 48px`, `padding: 12px 0`) with touch feedback.

### E. Consultation & Booking Suite
* **Desktop:** Two-column split interface (Left: Glass booking card with input fields; Right: Clinic location map & route guidance).
* **Mobile:** Seamless vertical hierarchy. The booking card is presented first with simplified inputs and prominent one-tap WhatsApp button, followed immediately by the physical clinic location card with a one-tap *"Abrir no Google Maps"* trigger.

### F. Touch & Ergonomic Guidelines
* **Minimum Tap Target:** All interactive buttons, chips, and links enforce `min-height: 48px` and `min-width: 48px`.
* **Overscroll Behavior:** `overscroll-behavior-x: none` and `touch-action: pan-y pinch-zoom` to prevent horizontal drag bouncing.

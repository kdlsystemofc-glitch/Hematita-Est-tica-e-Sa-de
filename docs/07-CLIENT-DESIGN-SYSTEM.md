# 07 — CLIENT DESIGN SYSTEM: HEMATITA ESTÉTICA E SAÚDE
**Document Status:** Complete Client-Owned Design Tokens & System  
**Phase:** 04 — Client Design System Translation  
**Client:** Hematita Estética e Saúde  
**Architecture Source:** Reference DNA (SkyClinics)  
**Identity Source:** Real Client Truth & Visual Evidence  
**Audit Date:** 2026-08-17  

---

## 1. DESIGN SYSTEM FOUNDATION & ESSENCE

This design system translates the physical reality, clinical authority, and welcoming warmth of **Hematita Estética e Saúde** into an uncompromising, production-grade digital experience.

* **Reference DNA (Architecture):** Controls spatial hierarchy, asymmetrical layout rhythms, monumental typography tracking, and kinetic line interactions.
* **Client DNA (Identity):** Controls the color palette, typography personality, authentic photography, botanical motifs, and humanized clinical voice.

---

## 2. COMPREHENSIVE COLOR TOKEN MATRIX

Every color token is strictly derived from verified client evidence (physical clinic architecture, signage, apparel, clinical devices, and promotional assets) rather than arbitrary industry stereotypes.

| Token Name | CSS Variable | Hex / RGBA Value | Source / Evidence | Role & Application | Rationale |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Brand Primary (Mineral Slate)** | `--color-brand-primary` | `#222629`<br>`rgb(34, 38, 41)` | Physical facade stucco (`imgi_41`, `imgi_55`), 3D reception accent wall (`imgi_57`), tailored black jalecos (`imgi_61`), Hematite ore mineral identity | Primary structural color, main brand titles, primary solid buttons, footer background | Directly embodies the *Hematita* name (metallic slate iron crystal) and mirrors the physical architecture of the clinic. |
| **Brand Secondary (Botanical Green)** | `--color-brand-secondary` | `#1C3A2B`<br>`rgb(28, 58, 43)` | Lush green foliage wall (`imgi_24`, `imgi_61`), reception kokedama planter (`imgi_57`), laser typography (`imgi_48`) | Core brand accent, interactive link hover, active states, secondary badges | Reflects vitality, natural regeneration, and the signature physical foliage photo wall of the clinic. |
| **Brand Accent (Vibrant Berry / Magenta)** | `--color-brand-accent` | `#C2185B`<br>`rgb(194, 24, 91)` | Botox Day campaign banner (`imgi_29`), clinic scrubs (`imgi_10`), illuminated neon heart icon (`imgi_24`, `imgi_61`) | High-priority conversion accents, active indicators, pulsating status dots, capsule underlines | Adds energetic warmth, feminine empowerment, and visual focus to key conversion triggers. |
| **Brand Gold (Champagne Metallic)** | `--color-brand-gold` | `#C5A059`<br>`rgb(197, 160, 89)` | Jaleco zipper & chest embroidery (`imgi_55`, `imgi_61`), Alma laser typography (`imgi_59`), nail art details (`imgi_51`) | Star ratings (5.0 Google), subtle borders, luxury metallic accents | Communicates premium clinical precision, craftsmanship, and subtle luxury without garish yellow. |
| **Background Primary (Warm Alabaster Stone)** | `--color-bg-primary` | `#E8E7E5`<br>`rgb(232, 231, 229)` | Exterior patio stone tiles (`imgi_41`), interior walls, social template canvases (`imgi_28`, `imgi_31`) | Main page canvas background, body background | Provides an unhurried, warm, organic light canvas that eliminates harsh sterile white glare while maintaining high contrast. |
| **Background Secondary (Soft Linen Cream)** | `--color-bg-secondary` | `#F6F5F2`<br>`rgb(246, 245, 242)` | Interior reception sheer curtains (`imgi_57`), procedure room walls | Alternating section containers, card surface backdrops | Softens visual transitions and adds subtle tactile depth. |
| **Surface (Frosted Glass)** | `--color-surface` | `rgba(255, 255, 255, 0.78)` | Reception glass counter, sheer curtains, floating consultation card | Navigation capsule, floating cards, consultation forms, audio orb | Creates translucent spatial depth over atmospheric backgrounds using `backdrop-filter: blur(18px)`. |
| **Surface Solid (Clinical Pure White)** | `--color-surface-solid` | `#FFFFFF`<br>`rgb(255, 255, 255)` | Reception cabinetry (`imgi_57`), treatment towels, sterile procedure materials | Pure white container surfaces, form input fields, modal backdrops | Represents clinical hygiene, cleanliness, and modern precision. |
| **Text Primary (Deep Mineral Slate)** | `--color-text-primary` | `#222629`<br>`rgb(34, 38, 41)` | Logo typography, physical plaque text (`imgi_55`) | Display headlines, protocol titles, primary copy | Maximum contrast and readability (WCAG AAA compliant on `#E8E7E5` and `#FFFFFF`). |
| **Text Secondary (Slate Muted)** | `--color-text-secondary` | `#555A5D`<br>`rgb(85, 90, 93)` | Descriptive paragraphs, disclaimer text (`imgi_28`) | Body copy, procedure explanations, patient instructions | Balanced reading contrast with soft optical density. |
| **Text Muted / Light** | `--color-text-muted` | `rgba(34, 38, 41, 0.60)` | Eyebrow subtitles, tags, timestamps | Section eyebrows, copyright notices, index counters (`01`, `02`) | Subtle contextual metadata. |
| **Interactive State** | `--color-interactive` | `#1C3A2B` (Hover) / `#C2185B` (Focus) | Interactive buttons, expanding lines, pill hover | Buttons, navigation links, tabs, sliders | Immediate visual feedback with smooth easing transitions. |
| **Border System** | `--color-border` | `rgba(34, 38, 41, 0.12)` (Dark) / `rgba(255, 255, 255, 0.45)` (Light) | Card edges, form inputs, divider lines | Container outlines, glass capsule borders, table dividers | Featherweight borders for crisp structural containment without visual heaviness. |

---

## 3. TYPOGRAPHIC SYSTEM

```
┌────────────────────────────────────────────────────────────────────────┐
│                        TYPOGRAPHY HIERARCHY                            │
├───────────────────┬────────────────────────────────────────────────────┤
│ DISPLAY / TITLE   │ Cinzel / Cormorant Garamond (Caps, Tracked 0.25em)  │
│ HEADING           │ Cormorant Garamond (Editorial Serif, Regular/Italic│
│ BODY COPY         │ Plus Jakarta Sans (Clean Geometric Sans, 1.65 Lh)  │
│ METADATA & STAMPS │ Plus Jakarta Sans (Uppercase, Tracked 0.20em, 600) │
│ BUTTONS & CTAs    │ Plus Jakarta Sans (Semi-bold, Tracked 0.10em)      │
└───────────────────┴────────────────────────────────────────────────────┘
```

### A. Display & Brand Typography (Identity Dimension)
* **Typeface:** `Cinzel` paired with `Cormorant Garamond`
* **Styling:** Monumental All-Caps, letter-spacing `0.22em` to `0.32em`, optical centering via proportional text-indent.
* **Role:** Brand wordmark (`HEMATITA`), major section signatures, and hero focal title.
* **Rationale:** Recreates the exact Roman stone-carved, prestigious serif identity seen on the client's official logo (`imgi_2`, `imgi_23`) and reception wall (`imgi_57`), expressing clinical excellence and timeless beauty.

### B. Editorial Headings
* **Typeface:** `Cormorant Garamond` (Serif Display)
* **Styling:** Normal & Italic weights, large display scale (32px to 52px), tight line-height (`1.15` to `1.25`).
* **Role:** Editorial manifesto statement (*"Cuidando da sua saúde e beleza..."*), protocol titles, and testimonial quotes.
* **Rationale:** Evokes high-end medical-luxury magazine layout, positioning Hematita above common commercial salons.

### C. Body & Descriptive Typography
* **Typeface:** `Plus Jakarta Sans` (Geometric Humanist Sans)
* **Styling:** Weights 400 (Regular) and 500 (Medium), line-height `1.65`, letter-spacing `0.01em`.
* **Role:** Treatment descriptions, clinical explanations, before & after notes, and pricing tables.
* **Rationale:** Exceptionally clean geometry and generous x-height ensures crystal-clear readability across all screen densities.

### D. Metadata & Orientation Stamps
* **Typeface:** `Plus Jakarta Sans`
* **Styling:** Weight 600 (Semi-Bold), All-Caps, letter-spacing `0.18em` to `0.24em`, font-size `10px` to `12px`.
* **Role:** Section eyebrows (`NOSSO COMPROMISSO`, `TRATAMENTOS`), numeric protocol markers (`01`, `02`, `03`, `04`), location chips (`SBC · SP`).

### E. Action & CTA Typography
* **Typeface:** `Plus Jakarta Sans`
* **Styling:** Weight 600, uppercase, letter-spacing `0.08em` (widens to `0.15em` on hover).
* **Role:** Button labels (*"AGENDAR CONSULTA"*, *"COMECE AQUI"*), navigation menu items.

---

## 4. IMAGE LANGUAGE & ART DIRECTION

1. **Crop & Aspect Ratio Philosophy:**
   * *Monumental Flagship Image:* Landscape `16:9` or `21:9` for dominant technology (e.g. Soprano ICE Platinum).
   * *Stepped Clinical Canvases:* Custom polygonal masks or `4:5` portrait crops for facial transformations and therapist procedures (`imgi_23`, `imgi_28`).
   * *Social Proof Before & Afters:* Strict `1:1` square or `4:5` vertical pairing with patient consent disclaimers.
2. **Radius Logic:**
   * Modern architectural radii: `4px` on sharp structural containers, `8px` on glass cards, `999px` on interactive pills and buttons.
3. **Image Treatment & Color Grading:**
   * Natural, warm, authentic clinical grading. No artificial skin blur or distorted filters.
   * Subtle ambient drop-shadow: `0 20px 45px rgba(34, 38, 41, 0.08)` to lift photographic canvases gently off the paper background.
4. **Object-Position Standards:**
   * `object-fit: cover` with focal anchoring (`object-position: center top` for facial procedures, `object-position: center center` for equipment).

---

## 5. GRAPHIC & ICONOGRAPHIC LANGUAGE

1. **Continuous Line Art Brand Icon:** Handcrafted SVG featuring the serene female profile contour flowing into open hands cradling a botanical lotus flower.
2. **5×5 Geometric Dot Matrix Constellation:** Stylized grid emblem in green and berry accents, providing a modern technological pulse that unifies the header, hero, and transition sections.
3. **Delicate Botanical Line Motifs:** Ultra-thin vector branch and leaf drawings derived from client price sheets (`imgi_27`).
4. **Frosted Glass Surfaces (Glassmorphism):** High-diffusion blur (`18px`), `78%` white opacity, and subtle `1px` translucent borders for floating conversion elements.

---

## 6. UI COMPONENT LANGUAGE

### A. Buttons (Primary & Secondary)
* **Primary Conversion Button (*"Agendar Consulta"*):**
  * *Base:* Solid Mineral Slate (`#222629`), white text, `border-radius: 999px`, padding `10px 20px`.
  * *Hover:* Background transitions to Botanical Green (`#1C3A2B`), letter-spacing widens to `0.15em`, elevation shadow `0 8px 24px rgba(28, 58, 43, 0.25)`.
* **Secondary Glass Pill (*"Comece Aqui"*):**
  * *Base:* Translucent glass (`rgba(255,255,255,0.85)`), border `1px solid rgba(255,255,255,0.6)`, centered berry accent underline.
  * *Hover:* Underline expands from `32px` to `64px`, subtle lift `translateY(-2px)`.

### B. Kinetic Action Links (`EXPLORE ─────── →`)
* Directional text with expanding horizontal underline (`0% → 80%`) and directional arrow translation (`+6px`) on pointer hover.

### C. Floating Navigation Capsule
* Frosted pill container floating on the top-right, housing navigation items with micro-tracking hover states and verified Google review badge (`SBC · SP ★ 5.0`).

### D. Interactive Sound Equalizer Orb
* 38px height pill capsule housing an oscillating 3-bar sound wave meter, live status dot, and click-to-toggle audio control.

---

## 7. MOTION PERSONALITY & TIMINGS

* **Overall Vibe:** Serene, deliberate, clinical luxury. Motion never feels rushed or bouncy.
* **Standard Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (Smooth Luxury Ease-Out).
* **Hover Transitions:** `0.4s` to `0.5s` duration for letter-spacing and underline expansion.
* **Scroll-Triggered Reveals:** Hardware-accelerated `translateY(24px → 0px)` with `opacity: 0 → 1` over `1.0s` to `1.2s`.
* **Reduced Motion Guarantee:** Full override via `@media (prefers-reduced-motion: reduce)`.

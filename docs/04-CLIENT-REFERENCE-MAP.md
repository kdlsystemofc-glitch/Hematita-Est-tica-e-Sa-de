# 04 — CLIENT ↔ REFERENCE MAPPING: HEMATITA ESTÉTICA E SAÚDE
**Document Status:** Complete Structural & Content Bridge  
**Phase:** 02 — Deep Reference Reverse Engineering  
**Target Reference:** SkyClinics (`https://skyclinics.al/`)  
**Client:** Hematita Estética e Saúde  
**Audit Date:** 2026-08-17  

---

## 1. MACROSCOPIC CLIENT ↔ REFERENCE STRUCTURAL BRIDGE

| Reference Architecture DNA | Functional Role | Hematita Client Content DNA | Client Source Asset | Adaptation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **Fixed Glass Top Header** | Persistent navigation & primary conversion trigger | Hematita logo mark, navigation to Tratamentos, Clínica, Equipe, Localização, and *"Agendar Consulta"* CTA | Reconstructed clean SVG of official Hematita logo mark (`imgi_2`, `imgi_23`, `imgi_57`) | Replicate frosted glass navbar with backdrop-blur, tracked navigation typography, and solid pill button linking to WhatsApp booking. |
| **Hero Viewport: Atmospheric Immersion** | Establish instant emotional calm, clinical prestige, and brand scale | *"HEMATITA ESTÉTICA E SAÚDE"* with descriptor *"Saúde & Beleza em um só lugar"* and direct WhatsApp consultation anchor | `imgi_57_...jpg` (Reception & Cantinho do Café 3D Logo) & `imgi_61_...jpg` (Team) & `imgi_55_...jpg` (Facade) | Frame the warm, architectural interior of the clinic with subtle ambient lighting, monumental tracked serif typography, and bottom-corner indicators. |
| **Hero Sub-Branch Link** | Secondary path for distinct service categories | *"Explore nossos tratamentos — facial, corporal, laser e injetáveis →"* | Verified treatments matrix from `docs/00-CLIENT-TRUTH.md` | Kinetic line with expanding arrow and breathing animation on hover. |
| **Hero Bottom Indicators** | Guide scrolling exploration & interactive ambiance | Left: *"↓ ROLE PARA CONHECER"*<br>Right: Interactive clinic audio toggle / music ambience control | Client brand voice | Position subtle, minimal bottom-left scroll prompt and bottom-right interactive sound orb. |
| **Topographic Particle / Dot Field & Glass Capsule** | Visual transition & central conversion anchor | *"COMECE AQUI"* — *"AGENDE SUA AVALIAÇÃO"* with direct WhatsApp initiation | WhatsApp numbers: `(11) 99639-2651` (Camila) / `(11) 98725-4500` (Nathalia) | Center a frosted glass capsule with subtle inner glow above a kinetic mineral constellation field. |
| **Editorial Manifesto (*Our Approach*)** | Philosophical anchor, emotional connection, and clinical authority | *"Cuidando da sua saúde e beleza através de tecnologia avançada, onde cada procedimento é planejado com precisão para revelar sua melhor versão."* | Client philosophy: *"Seja sua melhor versão"* & review by Vanderleia Andrade | Massive top/bottom whitespace (180px), centered editorial serif typography, and tracked eyebrow label `NOSSO COMPROMISSO`. |
| **Protocol 01 (Stepped Left Canvas + Right Stack)** | First clinical pillar showcase (Facial / Laser Technology) | **01 — Lavieen & Rejuvenescimento Facial**<br>Laser de Thulium para uniformização de tom, poros e renovação celular com efeito BB Glow. | `imgi_28_...jpg` (Lavieen Before & After) + `imgi_23_...jpg` (Botox application) | Stepped polygonal canvas containing real Lavieen result; right column features index `01`, title, copy, and `CONHEÇA O LAVIEEN ─────── →`. |
| **Protocol 02 (Monumental Wide Panoramic Canvas)** | Core flagship clinical technology (Dominant Body & Laser System) | **02 — Depilação a Laser Soprano ICE Platinum**<br>Tecnologia padrão-ouro da Alma Lasers com trio de comprimentos de onda para todos os tipos de pele. | `imgi_59_...jpg` (Real Alma Soprano ICE machine in-clinic) + `imgi_27_...jpg` (Laser price sheet & render) | Full-width monumental landscape container displaying in-clinic laser console; lower 2-column split with packages summary, pill CTA *"AGENDAR AVALIAÇÃO →"*, and link *"TABELA DE PACOTES ─────── →"*. |
| **Protocol 03 (Inverted Left Stack + Right Stepped Canvas)** | Specialized clinical body remodeling & therapeutic drainage | **03 — Drenagem Magic, Lipedema & Pós-Operatório**<br>Protocolos avançados de fisioterapia dermato-funcional para remodelagem corporal, alívio de lipedema e reabilitação pós-cirúrgica. | `imgi_44_...jpg` (Drenagem Magic result) + `imgi_43_...jpg` (Pós-operatório healing) + `imgi_42_...jpg` (Lipedema) | Content on left with index `03`, title, copy, and `VER RESULTADOS ─────── →`; stepped canvas on right showcasing real single-session drainage transformation. |
| **Protocol 04 (Square Canvas Left + Right Stack)** | High-tech body contouring & sculpting | **04 — Criofrequência & EZBODY**<br>Associação de tecnologias para contração de colágeno, redução de gordura localizada e tonificação muscular profunda. | `imgi_37_...jpg` (Criofrequência 2 sessões) + `imgi_34_...jpg` (EZBODY contouring) + `imgi_31_...jpg` (Enzimas) | Square canvas on left displaying before/after contouring; right column holds index `04`, title, description, and `INICIAR TRANSFORMAÇÃO ─────── →`. |
| **Interactive Consultation & Booking Suite** | Frictionless lead capture and conversion | **Inicie seu Atendimento Personalizado**<br>Formulário de contato (Nome, Telefone, Tratamento de interesse) + Botão Direto WhatsApp | Verified WhatsApp endpoints: Camila `(11) 99639-2651` / Nathalia `(11) 98725-4500` | Left side: Elegant glass booking card with inputs and dual submit (WhatsApp direct / Form). Right side: Interactive location & clinic map card with address, plus codes, and business hours. |
| **Geographic / Map Anchor** | Local presence, accessibility, and credibility | **Localização em São Bernardo do Campo**<br>Alameda Princesa Isabel, 557 - Nova Petrópolis, SBC - SP | `imgi_41_...jpg` (Clinic facade photo) + Google Maps coordinate data | Interactive clinic map card with route button (*"Como Chegar"*), Google Maps 5.0-star badge, and parking notice. |
| **Monolithic Deep Footer** | Persistent brand closure, contact, social, and legal info | Hematita Estética e Saúde wordmark, Instagram `@hematitaesteticaesaude`, WhatsApp, copyright, LGBTQ+ and women-owned badges | Verified business metadata | Deep slate background (`#25282A`), high-contrast crisp typography, responsive column distribution. |

---

## 2. SOCIAL PROOF & TESTIMONIAL INTEGRATION STRATEGY

In full compliance with `@social-proof-architect`, social proof is not dumped into a generic 3-card box. It is seamlessly integrated at points of friction:

1. **Header / Hero Rating Anchor:** Subtle `5.0 ★★★★★ (51 avaliações no Google)` badge near the hero CTA to reduce initial skepticism.
2. **Protocol Result Pairing:** Every treatment protocol (01–04) directly embeds verified client Before & After photography with session count counters (*"1 sessão"*, *"2 sessões"*) and patient authorization disclaimers.
3. **Founder Credibility Module:** Direct inclusion of Camila (>10 years client retention) and Nathalia in their physical clinic space (`imgi_55`, `imgi_61`) immediately preceding the consultation booking form.

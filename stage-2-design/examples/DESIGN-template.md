# Design System: [Project Name]

**Stitch Project ID:** [ID]

---

## 1. Visual Theme & Atmosphere

[Describe the mood and aesthetic philosophy in evocative language]

Example: "Dark cyberpunk meets corporate trust. Dense, data-rich layouts with electric accents that pulse with energy. The design communicates security and innovation through its bold contrast and technical precision."

---

## 2. Color Palette

| Role | Descriptive Name | Hex | Usage |
|------|------------------|-----|-------|
| Background | [e.g., Deep Space] | #0a0e17 | Page base, body |
| Surface | [e.g., Midnight Panel] | #161c27 | Cards, modals, header |
| Primary | [e.g., Electric Cyan] | #0df2f2 | CTAs, links, highlights |
| Secondary | [e.g., Violet Pulse] | #7c3aed | Accents, gradients |
| Text Primary | [e.g., Pure White] | #ffffff | Headlines, important text |
| Text Secondary | [e.g., Slate Mist] | #94a3b8 | Body copy, descriptions |
| Border | [e.g., Frost Line] | rgba(255,255,255,0.1) | Dividers, card edges |
| Success | [e.g., Neon Green] | #22c55e | Positive feedback |
| Error | [e.g., Alert Red] | #ef4444 | Error states |

---

## 3. Typography

### Font Families
- **Display/Headlines:** [Font Name, e.g., Space Grotesk]
- **Body Text:** [Font Name, e.g., Inter]
- **Monospace:** [Font Name, e.g., JetBrains Mono]

### Weight Usage
- **Headlines:** Bold (700)
- **Subheadings:** Semibold (600)
- **Body:** Regular (400)
- **Captions:** Medium (500)

### Sizes (Desktop)
- **H1:** 48-64px
- **H2:** 36-48px
- **H3:** 24-32px
- **Body:** 16-18px
- **Small:** 12-14px

### Character
- Headlines: Tight letter-spacing (-0.02em)
- Body: Relaxed line-height (1.6)
- Captions: Uppercase, wide tracking

---

## 4. Component Styles

### Buttons

**Primary Button:**
- Shape: Pill-shaped (rounded-full)
- Background: Primary color (#0df2f2)
- Text: Dark background color
- Hover: Subtle glow, scale(1.02)

**Secondary Button:**
- Shape: Same as primary
- Background: Transparent
- Border: 1px primary color
- Text: Primary color
- Hover: Fill with 10% primary

**Ghost Button:**
- Shape: Subtle rounded (8px)
- Background: Transparent
- Border: 1px white/20
- Text: White
- Hover: Border primary, text primary

### Cards

- Background: Surface color with glassmorphism
- Border: 1px rgba(255,255,255,0.1)
- Corner Radius: 12px (rounded-xl)
- Padding: 24px
- Shadow: None or subtle glow on hover
- Hover: Border brightens, subtle lift

### Inputs

- Background: rgba(255,255,255,0.05)
- Border: 1px rgba(255,255,255,0.1)
- Focus Border: Primary color with glow
- Corner Radius: 8px
- Padding: 12px 16px
- Placeholder: Text secondary color

### Navigation

- Style: Glassmorphism sticky header
- Background: Surface with backdrop-blur
- Height: 80px (desktop), 64px (mobile)
- Border: Bottom 1px subtle

---

## 5. Layout Principles

### Container
- Max Width: 1280px
- Padding: 24px (mobile), 48px (tablet), 64px (desktop)

### Spacing Scale
- Section Padding: 80px (desktop), 48px (mobile)
- Component Gap: 24px
- Element Gap: 16px
- Tight Gap: 8px

### Grid
- Columns: 12
- Gap: 24px
- Breakpoints:
  - Mobile: <640px
  - Tablet: 640px-1024px
  - Desktop: >1024px

---

## 6. Stitch Prompt Block

**Copy this into every Stitch prompt:**

```
**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first, responsive
- Theme: [Dark/Light], [style adjectives]
- Background: [Name] (#hex)
- Surface: [Name] (#hex)
- Primary: [Name] (#hex) for CTAs and highlights
- Secondary: [Name] (#hex) for accents
- Text Primary: (#hex)
- Text Secondary: (#hex)
- Corners: [Description, e.g., 12px cards, pill buttons]
- Shadows: [Description, e.g., soft glow on interactive]
- Font: [Font name] for display
```

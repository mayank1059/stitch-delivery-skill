---
name: stage-2-design
description: Design generation using Stitch AI. Creates all page layouts, extracts design system, and exports HTML files.
allowed-tools:
  - "stitch*:*"
  - "Read"
  - "Write"
  - "web_fetch"
---

# Stage 2: Design Generation

**Purpose:** Generate all page layouts in Stitch, establish design system, and export HTML files.

> ⚠️ **This skill does NOT write Astro/React code.** It only generates Stitch designs and exports HTML.

---

## Prerequisites

Before starting:
- [ ] `PROJECT.md` exists with approved sitemap
- [ ] Stitch MCP is configured and accessible
- [ ] Content strategy is defined (Stage 1 complete)

---

## Phase 2.1: Stitch Project Setup

### Create Stitch Project

```javascript
mcp_stitch_create_project({
  title: "[Project Name] Website"
})
// Save the returned project ID
```

### Save Project Reference

Create `stitch.json`:
```json
{
  "projectId": "1234567890",
  "projectName": "Project Name Website",
  "createdAt": "2024-01-15",
  "screens": []
}
```

---

## Phase 2.2: Prompt Engineering

### The Prompt Template

Every Stitch prompt should follow this structure:

```markdown
[One compelling sentence describing the page purpose and vibe]

**DESIGN SYSTEM:**
- Platform: Web, Desktop-first, responsive
- Theme: [Dark/Light], [adjectives: modern, premium, cyberpunk, minimal, etc.]
- Background: [Descriptive name] (#hexcode)
- Primary Accent: [Descriptive name] (#hexcode) for CTAs and highlights
- Secondary Accent: [Descriptive name] (#hexcode) for supporting elements
- Text Primary: [Color] (#hexcode)
- Text Secondary: [Color] (#hexcode)
- Corners: [Pill-shaped / Softly rounded / Sharp edges]
- Shadows: [Soft diffused / High contrast / None (flat)]
- Typography: [Font family] - clean, modern, readable

**Page Structure:**
1. **[Section Name]:** [Detailed description of content and layout]
2. **[Section Name]:** [Description]
3. **[Section Name]:** [Description]
...

**Content:**
- Headlines: [Actual headline text]
- Subtext: [Actual description text]
- CTAs: [Button labels]
```

### Prompt Enhancement Rules

Transform vague descriptions into specific UI language:

| Vague | Specific |
|-------|----------|
| "menu at top" | "sticky glassmorphism header with logo, nav links, and primary CTA button" |
| "some info" | "three-column feature grid with icons, headlines, and descriptions" |
| "contact form" | "centered card with labeled inputs, dropdown, textarea, and submit button" |
| "footer" | "4-column footer with logo, navigation groups, contact info, and social links" |

### Style Amplification

| Basic | Enhanced |
|-------|----------|
| "modern" | "clean, minimal, generous whitespace, subtle animations" |
| "professional" | "sophisticated, trustworthy, muted colors, subtle shadows" |
| "dark mode" | "deep charcoal background, high-contrast cyan accents, soft glows" |
| "fun" | "vibrant gradients, playful illustrations, bold rounded corners" |

---

## Phase 2.3: Generate Pages

### Generation Order

**Always start with Homepage** to establish the design language:

```javascript
// 1. Generate Homepage first
mcp_stitch_generate_screen_from_text({
  projectId: "[ID]",
  prompt: "[Homepage prompt with full design system]",
  deviceType: "DESKTOP"
})
```

**Then generate remaining pages** using consistent design tokens:

```javascript
// 2. Generate each subsequent page
const pages = ['about', 'services', 'contact', 'blog'];

for (const page of pages) {
  mcp_stitch_generate_screen_from_text({
    projectId: "[ID]",
    prompt: `[${page} prompt with same design system]`,
    deviceType: "DESKTOP"
  });
}
```

### Track Progress

Update `stitch.json` after each generation:
```json
{
  "projectId": "1234567890",
  "screens": [
    {"name": "homepage", "screenId": "abc123", "status": "generated"},
    {"name": "about", "screenId": "def456", "status": "generated"}
  ]
}
```

---

## Phase 2.4: Design System Extraction

After generating the Homepage, extract the design system:

### Fetch and Analyze

```javascript
// Get the HTML code
mcp_stitch_fetch_screen_code({
  projectId: "[ID]",
  screenId: "[Homepage Screen ID]"
})
```

### Create DESIGN.md

```markdown
# Design System: [Project Name]
**Stitch Project ID:** [ID]

## 1. Visual Theme & Atmosphere
[Describe the mood: "Dark cyberpunk meets corporate trust. 
Dense, data-rich layouts with electric accents that pulse with energy."]

## 2. Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Background | Deep Space | #0a0e17 | Page base |
| Surface | Midnight Panel | #161c27 | Cards, headers |
| Primary | Electric Cyan | #0df2f2 | CTAs, links, highlights |
| Secondary | Violet Pulse | #7c3aed | Accents, gradients |
| Text Primary | Pure White | #ffffff | Headlines |
| Text Secondary | Slate Mist | #94a3b8 | Body copy |
| Success | Neon Green | #22c55e | Positive states |
| Border | Frost Line | rgba(255,255,255,0.1) | Dividers |

## 3. Typography

- **Display Font:** Space Grotesk
- **Body Font:** Inter or system-ui
- **Headlines:** Bold (700), tight letter-spacing
- **Body:** Regular (400), relaxed line-height (1.6)
- **Captions:** Medium (500), uppercase, wide tracking

## 4. Component Styles

### Buttons
- **Primary:** Pill-shaped, Electric Cyan fill, dark text
- **Secondary:** Ghost style, border only, cyan text
- **Hover:** Subtle glow effect, scale(1.02)

### Cards
- **Style:** Glassmorphism with backdrop-blur
- **Border:** 1px rgba(255,255,255,0.1)
- **Corners:** 12px radius
- **Shadow:** Soft cyan glow on hover

### Inputs
- **Background:** rgba(255,255,255,0.05)
- **Border:** 1px rgba(255,255,255,0.1)
- **Focus:** Cyan border, subtle glow
- **Corners:** 8px radius

## 5. Layout Principles

- **Max Width:** 1280px container
- **Section Padding:** 80px vertical (desktop), 48px (mobile)
- **Grid:** 12-column, 24px gap
- **Cards:** Consistent 24px internal padding

## 6. Stitch Prompt Block

**Copy this into every prompt:**
```
**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first
- Theme: Dark cyberpunk, premium, security-focused
- Background: Deep Space (#0a0e17)
- Surface: Midnight Panel (#161c27)
- Primary: Electric Cyan (#0df2f2) for CTAs
- Secondary: Violet Pulse (#7c3aed) for accents
- Text: White (#ffffff) headlines, Slate (#94a3b8) body
- Corners: 12px cards, pill buttons
- Shadows: Soft cyan glow on interactive elements
- Font: Space Grotesk for display
```
```

---

## Phase 2.5: Export HTML Files

### Fetch All Screens

```javascript
// For each generated screen
const screens = ['homepage', 'about', 'services', 'contact'];

for (const screen of screens) {
  const html = mcp_stitch_fetch_screen_code({
    projectId: "[ID]",
    screenId: "[screen's ID]"
  });
  
  // Save to stitch-exports/
  writeFile(`stitch-exports/${screen}.html`, html);
}
```

### Export Folder Structure

```
project/
├── stitch.json
├── DESIGN.md
├── PROJECT.md
└── stitch-exports/
    ├── homepage.html
    ├── about.html
    ├── services.html
    ├── contact.html
    └── blog-index.html
```

---

## Quality Checklist

Before moving to Stage 3:

- [ ] All pages in sitemap have been generated
- [ ] Design system is consistent across pages
- [ ] DESIGN.md is complete and accurate
- [ ] All HTML files exported to `stitch-exports/`
- [ ] `stitch.json` tracks all screen IDs
- [ ] Visual review passed (headers/footers consistent)

---

## Output Summary

| Deliverable | Location |
|-------------|----------|
| Stitch Project | stitch.withgoogle.com/projects/[ID] |
| Design System | `DESIGN.md` |
| Screen Tracking | `stitch.json` |
| HTML Exports | `stitch-exports/*.html` |

---

## Next Step

Once all designs are exported and approved:

→ **Proceed to Stage 3: Development** (`stage-3-development`)

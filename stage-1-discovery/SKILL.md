---
name: stage-1-discovery
description: Project discovery, sitemap planning, and content strategy. Interactive interview to define website scope, structure, and content requirements.
allowed-tools:
  - "Read"
  - "Write"
  - "generate_image"
---

# Stage 1: Discovery & Planning

**Purpose:** Understand the client's needs, define website scope, create sitemap, and plan content strategy.

> ⚠️ **This skill does NOT generate any designs or code.** It only produces planning documents.

---

## The Discovery Interview

### Step 1: Basic Information

Ask the client these questions:

```markdown
## Project Basics

1. **Website Name:** What is the business/project name?
2. **Domain:** Do you have a domain? (e.g., example.com)
3. **Niche/Industry:** What industry or niche? 
   - Examples: Digital Agency, Restaurant, Hotel, E-commerce, SaaS, Portfolio
4. **Location:** Where is the business based?
   - City, State, Country
   - Service area (local, regional, national, global)
5. **Target Audience:** Who are your ideal customers?
```

### Step 2: Website Scope

Determine the project size:

| Scope | Pages | Typical Use Case | Timeline |
|-------|-------|------------------|----------|
| **Single Page** | 1 | Landing page, event, promo | 1-2 days |
| **Compact** | 3-5 | Small business, portfolio | 3-5 days |
| **Standard** | 6-12 | Full business site, blog | 1-2 weeks |
| **Enterprise** | 13-30+ | Large org, multiple services | 2-4 weeks |

**Questions:**
```markdown
## Scope Determination

6. **Primary Goal:** What should visitors do?
   - [ ] Contact you
   - [ ] Make a purchase
   - [ ] Learn about services
   - [ ] Book an appointment
   - [ ] Read content

7. **Website Size:** How extensive should the site be?
   - [ ] Single Page (everything on one scrollable page)
   - [ ] Compact (Home + 2-4 essential pages)
   - [ ] Standard (Full site with blog)
   - [ ] Enterprise (Complex with multiple sections)

8. **Dynamic Content:** Do you need a CMS?
   - [ ] No - Static content only
   - [ ] Yes - Blog
   - [ ] Yes - Portfolio/Projects
   - [ ] Yes - Products/Services
   - [ ] Yes - Multiple content types
```

### Step 3: Design Preferences

```markdown
## Design Direction

9. **Visual Style:** What mood/aesthetic?
   - [ ] Modern & Minimal
   - [ ] Bold & Colorful
   - [ ] Dark & Premium
   - [ ] Light & Friendly
   - [ ] Corporate & Professional
   - [ ] Creative & Artistic

10. **Color Preferences:** Any specific colors?
    - Brand colors (provide hex codes if available)
    - Or describe: "blues and greens", "warm earth tones"

11. **Inspiration:** Any websites you like?
    - List 1-3 URLs for reference
```

---

## Sitemap Generation

Based on discovery answers, generate the appropriate sitemap:

### Single Page Structure
```markdown
## Sitemap: Single Page

1. **Hero Section** - Headline, CTA
2. **About Section** - Brief intro
3. **Services/Features** - What you offer
4. **Testimonials** - Social proof
5. **Contact Section** - Form or details
6. **Footer** - Links, legal

Total: 1 page, 6 sections
```

### Compact Structure (3-5 pages)
```markdown
## Sitemap: Compact

### Core Pages
1. **Homepage** - Hero, overview, CTAs
2. **About** - Story, team, values
3. **Services** - What you offer
4. **Contact** - Form, location, hours

### Optional
5. **Portfolio/Gallery** - Work samples

Total: 4-5 pages
```

### Standard Structure (6-12 pages)
```markdown
## Sitemap: Standard

### Core Pages
1. Homepage
2. About Us
3. Services (Overview)
4. Contact

### Service Detail Pages
5. Service A
6. Service B
7. Service C

### Content Pages
8. Blog Index
9. Blog Post Template

### Utility Pages
10. Privacy Policy
11. Terms of Service

Total: 10-11 pages + blog posts
```

### Enterprise Structure (13-30+ pages)
```markdown
## Sitemap: Enterprise

### Level 1: Main Navigation
1. Homepage
2. About (with sub-pages)
3. Services (with category pages)
4. Industries (with vertical pages)
5. Resources (blog, guides, downloads)
6. Contact

### Level 2: About Section
7. Our Story
8. Team
9. Careers
10. Partners

### Level 2: Services Section
11-16. Individual service pages

### Level 2: Industries Section
17-22. Industry-specific pages

### Level 2: Resources
23. Blog Index
24. Blog Post Template
25. Case Studies
26. Downloads

### Utility
27. Privacy Policy
28. Terms of Service
29. FAQ
30. Thank You (post-conversion)

Total: 25-30+ pages
```

---

## Content Strategy

### Option A: Client Provides Content

If client has content ready:

```markdown
## Content Checklist

Please provide:
- [ ] Logo (SVG or high-res PNG)
- [ ] Brand colors (hex codes)
- [ ] Hero headlines and taglines
- [ ] About text / company story
- [ ] Service descriptions
- [ ] Team photos and bios
- [ ] Testimonials / reviews
- [ ] Contact information
- [ ] Social media links
- [ ] Product/service images

**Folder structure:**
content/
├── images/
│   ├── logo.svg
│   ├── hero/
│   ├── team/
│   └── portfolio/
├── copy/
│   ├── homepage.md
│   ├── about.md
│   └── services.md
└── data/
    ├── team.json
    └── testimonials.json
```

### Option B: AI-Generated Content

If client doesn't have content:

```markdown
## AI Content Generation Plan

Based on:
- Business: [Name]
- Niche: [Industry]
- Location: [City, Region]
- Audience: [Target customers]

**Will generate:**
1. Headlines and taglines
2. Service/product descriptions
3. About page copy
4. Placeholder testimonials
5. AI-generated images for:
   - Hero sections
   - Service illustrations
   - Background graphics
   
**Note:** AI images should be reviewed and replaced with real photos when available.
```

---

## Output: PROJECT.md

After discovery, create this file:

```markdown
# [Project Name] - Website Project

## Client Information
- **Business Name:** [Name]
- **Industry:** [Niche]
- **Location:** [City, State, Country]
- **Domain:** [example.com]

## Project Scope
- **Type:** [Single Page / Compact / Standard / Enterprise]
- **Total Pages:** [Number]
- **CMS Required:** [Yes/No]
- **Timeline:** [Dates]

## Design Direction
- **Style:** [Dark & Premium / Light & Minimal / etc.]
- **Primary Color:** [Color] (#hex)
- **Secondary Color:** [Color] (#hex)
- **Inspiration:** [URLs]

## Sitemap

### Core Pages
- [ ] Homepage
- [ ] About
- [ ] Services
- [ ] Contact

### Additional Pages
- [ ] [Page Name]
- [ ] [Page Name]

## Content Status
- [ ] Logo received
- [ ] Copy provided / AI-generating
- [ ] Images provided / AI-generating

## Next Step
→ Proceed to Stage 2: Design
```

---

## Handoff to Stage 2

Once PROJECT.md is complete and approved:

1. Client has reviewed and approved sitemap
2. Content strategy is defined
3. Design direction is clear

→ **Proceed to Stage 2: Design** (`stage-2-design`)

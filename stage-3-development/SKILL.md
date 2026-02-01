---
name: stage-3-development
description: Code development transforming Stitch HTML into production Astro components with WordPress CMS integration.
allowed-tools:
  - "Read"
  - "Write"
  - "Bash"
---

# Stage 3: Development

**Purpose:** Transform Stitch HTML exports into a production-ready Astro site with WordPress integration.

> ⚠️ **This skill is purely development.** No design changes, no deployment.

---

## Prerequisites

Before starting:
- [ ] `stitch-exports/` folder contains all HTML files
- [ ] `DESIGN.md` documents the design system
- [ ] `PROJECT.md` has approved sitemap
- [ ] Node.js 18+ installed

---

## Phase 3.1: Project Initialization

### Create Astro Project

```bash
# Initialize Astro in site/ directory
npm create astro@latest site -- --template minimal --typescript strict --git false

cd site

# Add integrations
npx astro add tailwind sitemap

# Install additional dependencies
npm install
```

### Project Structure

```
site/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   └── Footer.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Features.astro
│   │   │   ├── Testimonials.astro
│   │   │   └── CTA.astro
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── Card.astro
│   │       └── Input.astro
│   ├── layouts/
│   │   └── MainLayout.astro
│   ├── lib/
│   │   └── wordpress.ts
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── services.astro
│   │   ├── contact.astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [...slug].astro
│   └── styles/
│       └── global.css
├── public/
│   ├── fonts/
│   └── images/
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## Phase 3.2: Layout Setup

### MainLayout.astro

```astro
---
import Header from '../components/layout/Header.astro';
import Footer from '../components/layout/Footer.astro';
import '../styles/global.css';

interface Props {
  title: string;
  description?: string;
}

const { title, description = 'Default description' } = Astro.props;
---

<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content={description}>
  <title>{title}</title>
  
  <!-- Fonts from DESIGN.md -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body class="bg-background-dark text-white font-display min-h-screen">
  <Header />
  <main>
    <slot />
  </main>
  <Footer />
</body>
</html>
```

### Tailwind Configuration

```javascript
// tailwind.config.mjs
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Colors from DESIGN.md
      colors: {
        'background-dark': '#0a0e17',
        'surface-dark': '#161c27',
        'primary': '#0df2f2',
        'secondary': '#7c3aed',
      },
      fontFamily: {
        'display': ['Space Grotesk', 'sans-serif'],
      },
      // Add other design tokens from DESIGN.md
    },
  },
  plugins: [],
}
```

---

## Phase 3.3: HTML to Components

### Extraction Process

For each Stitch HTML file:

1. **Open the HTML** in `stitch-exports/`
2. **Identify sections** (header, hero, features, footer, etc.)
3. **Extract each section** into a component
4. **Replace hardcoded content** with props

### Example: Extract Header

**From Stitch HTML:**
```html
<header class="fixed top-0 w-full z-50 glass border-b border-white/10">
  <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <span class="text-primary text-3xl">🛡️</span>
      <h1 class="text-xl font-bold">BrandName</h1>
    </div>
    <nav class="hidden md:flex items-center gap-8 text-sm">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/services">Services</a>
      <a href="/contact">Contact</a>
    </nav>
    <button class="bg-primary text-background-dark px-5 py-2.5 rounded-full font-semibold">
      Get Started
    </button>
  </div>
</header>
```

**To Astro Component:**
```astro
---
// src/components/layout/Header.astro
interface Props {
  currentPage?: string;
}

const { currentPage = '' } = Astro.props;

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];
---

<header class="fixed top-0 w-full z-50 bg-background-dark/80 backdrop-blur-lg border-b border-white/10">
  <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
    <a href="/" class="flex items-center gap-3">
      <span class="text-primary text-3xl">🛡️</span>
      <span class="text-xl font-bold">BrandName</span>
    </a>
    
    <nav class="hidden md:flex items-center gap-8 text-sm">
      {navItems.map(item => (
        <a 
          href={item.href}
          class:list={[
            'hover:text-primary transition-colors',
            currentPage === item.href && 'text-primary'
          ]}
        >
          {item.label}
        </a>
      ))}
    </nav>
    
    <a href="/contact" class="bg-primary text-background-dark px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors">
      Get Started
    </a>
  </div>
</header>
```

### Component Checklist

Extract these components from Stitch HTML:

**Layout Components:**
- [ ] `Header.astro` - Navigation header
- [ ] `Footer.astro` - Site footer

**Section Components:**
- [ ] `Hero.astro` - Hero/banner sections
- [ ] `Features.astro` - Feature grids
- [ ] `Services.astro` - Service cards
- [ ] `Testimonials.astro` - Reviews/quotes
- [ ] `CTA.astro` - Call-to-action blocks
- [ ] `Stats.astro` - Metrics/numbers
- [ ] `Team.astro` - Team members grid

**UI Components:**
- [ ] `Button.astro` - Reusable button
- [ ] `Card.astro` - Content cards
- [ ] `Input.astro` - Form inputs

---

## Phase 3.4: WordPress Integration

### Setup API Client

```typescript
// src/lib/wordpress.ts
const WP_URL = import.meta.env.PUBLIC_WP_URL || 'https://cms.example.com';

export interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>;
  };
}

export async function getPosts(count = 10): Promise<Post[]> {
  const res = await fetch(
    `${WP_URL}/wp-json/wp/v2/posts?per_page=${count}&_embed`
  );
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}

export async function getPost(slug: string): Promise<Post | null> {
  const res = await fetch(
    `${WP_URL}/wp-json/wp/v2/posts?slug=${slug}&_embed`
  );
  if (!res.ok) throw new Error('Failed to fetch post');
  const posts = await res.json();
  return posts[0] || null;
}

export async function getPages(): Promise<Post[]> {
  const res = await fetch(`${WP_URL}/wp-json/wp/v2/pages?_embed`);
  if (!res.ok) throw new Error('Failed to fetch pages');
  return res.json();
}
```

### Blog Index Page

```astro
---
// src/pages/blog/index.astro
import MainLayout from '../../layouts/MainLayout.astro';
import { getPosts } from '../../lib/wordpress';

const posts = await getPosts(12);
---

<MainLayout title="Blog" description="Latest articles">
  <section class="py-24">
    <div class="max-w-7xl mx-auto px-6">
      <h1 class="text-4xl font-bold mb-12">Blog</h1>
      
      <div class="grid md:grid-cols-3 gap-8">
        {posts.map(post => (
          <article class="bg-surface-dark rounded-xl overflow-hidden border border-white/10">
            {post._embedded?.['wp:featuredmedia']?.[0] && (
              <img 
                src={post._embedded['wp:featuredmedia'][0].source_url}
                alt=""
                class="w-full aspect-video object-cover"
              />
            )}
            <div class="p-6">
              <h2 class="font-bold text-xl mb-2">
                <a href={`/blog/${post.slug}`} class="hover:text-primary">
                  <Fragment set:html={post.title.rendered} />
                </a>
              </h2>
              <div class="text-slate-400 text-sm" set:html={post.excerpt.rendered} />
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
</MainLayout>
```

### Dynamic Blog Post

```astro
---
// src/pages/blog/[...slug].astro
import MainLayout from '../../layouts/MainLayout.astro';
import { getPosts, getPost } from '../../lib/wordpress';

export async function getStaticPaths() {
  const posts = await getPosts(100);
  return posts.map(post => ({
    params: { slug: post.slug },
  }));
}

const { slug } = Astro.params;
const post = await getPost(slug as string);

if (!post) {
  return Astro.redirect('/404');
}
---

<MainLayout title={post.title.rendered} description="">
  <article class="py-24">
    <div class="max-w-3xl mx-auto px-6">
      <h1 class="text-4xl font-bold mb-8" set:html={post.title.rendered} />
      <div class="prose prose-invert max-w-none" set:html={post.content.rendered} />
    </div>
  </article>
</MainLayout>
```

---

## Phase 3.5: Create Pages

### Assemble Pages from Components

```astro
---
// src/pages/index.astro
import MainLayout from '../layouts/MainLayout.astro';
import Hero from '../components/sections/Hero.astro';
import Features from '../components/sections/Features.astro';
import Services from '../components/sections/Services.astro';
import Testimonials from '../components/sections/Testimonials.astro';
import CTA from '../components/sections/CTA.astro';
---

<MainLayout title="Home | BrandName" description="Your tagline here">
  <Hero />
  <Features />
  <Services />
  <Testimonials />
  <CTA />
</MainLayout>
```

---

## Phase 3.6: Testing

### Local Development

```bash
cd site
npm run dev
# Opens at http://localhost:4321
```

### Testing Checklist

- [ ] All pages load without errors
- [ ] Navigation works correctly
- [ ] Blog pulls from WordPress
- [ ] Responsive design works
- [ ] Images load properly
- [ ] Forms functional
- [ ] No console errors
- [ ] Performance acceptable

### Build Test

```bash
npm run build
npm run preview
```

---

## Output Summary

| Deliverable | Location |
|-------------|----------|
| Astro Project | `site/` |
| Components | `site/src/components/` |
| Pages | `site/src/pages/` |
| WordPress API | `site/src/lib/wordpress.ts` |
| Build Output | `site/dist/` |

---

## Development Checklist

- [ ] Astro project initialized
- [ ] Tailwind configured with design tokens
- [ ] Header/Footer extracted
- [ ] All section components created
- [ ] All pages assembled
- [ ] WordPress integration working
- [ ] Blog pages functional
- [ ] Local testing passed
- [ ] Production build successful

---

## Next Step

Once development is complete and tested:

→ **Proceed to Stage 4: Deployment** (`stage-4-deploy`)

---
name: stage-4-deploy
description: Production deployment to Cloudflare Pages, WordPress configuration, and client handoff.
allowed-tools:
  - "Bash"
  - "Read"
  - "Write"
---

# Stage 4: Deployment & Handoff

**Purpose:** Deploy the production site, configure WordPress CMS, and hand off to the client.

> ⚠️ **This skill is the final stage.** Ensure all development and testing is complete.

---

## Prerequisites

Before starting:
- [ ] `site/` Astro project builds successfully (`npm run build`)
- [ ] All pages tested locally
- [ ] WordPress is set up (if using CMS)
- [ ] Domain is available and DNS accessible

---

## Phase 4.1: Production Build

### Final Build

```bash
cd site

# Clean previous builds
rm -rf dist

# Production build
npm run build

# Verify build output
ls -la dist/
```

### Build Verification

Check that all expected files exist:
```bash
# List all HTML pages
find dist -name "*.html"

# Check asset sizes
du -sh dist/
```

---

## Phase 4.2: Deploy to Cloudflare Pages

### Option A: Direct Upload (Fastest)

```bash
# Login if needed
npx wrangler login

# Deploy
npx wrangler pages deploy ./dist --project-name=[project-name]
```

**First-time setup:**
```bash
# Create new project
npx wrangler pages project create [project-name]

# Deploy
npx wrangler pages deploy ./dist --project-name=[project-name]
```

### Option B: Git Integration (Recommended for ongoing)

1. **Push to GitHub:**
```bash
cd site
git init
git add .
git commit -m "Initial production build"
gh repo create [project-name]-site --private --source=. --push
```

2. **Connect to Cloudflare:**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Navigate to Workers & Pages → Create
   - Connect to Git → Select repository
   - Configure build:
     - Build command: `npm run build`
     - Output directory: `dist`
     - Node version: `18`

3. **Deploy:**
   - Save and deploy
   - Cloudflare auto-deploys on each push

### Deployment Output

```
✓ Deployed to https://[project-name].pages.dev

Production URL: https://[project-name].pages.dev
Preview URL: https://[commit-hash].[project-name].pages.dev
```

---

## Phase 4.3: Custom Domain Setup

### Add Domain in Cloudflare

1. Go to Cloudflare Pages → [Project] → Custom domains
2. Add domain: `example.com`
3. Add www redirect: `www.example.com`

### DNS Configuration

**If domain is on Cloudflare:**
- Automatically configured ✓

**If domain is elsewhere:**
Add CNAME record:
```
Type: CNAME
Name: @ (or www)
Target: [project-name].pages.dev
```

### SSL Certificate

- Cloudflare auto-provisions SSL
- Usually active within minutes
- Verify at: `https://example.com`

---

## Phase 4.4: WordPress Production Setup

### WordPress Hosting

**Recommended providers:**
- Cloudways (managed, scalable)
- Kinsta (premium, fast)
- SpinupWP (DigitalOcean-based)

### Installation Checklist

```markdown
## WordPress Setup

### Core
- [ ] Fresh WordPress installed
- [ ] Subdomain configured: cms.example.com
- [ ] SSL certificate active

### Plugins
- [ ] RankMath SEO (or Yoast)
- [ ] Advanced Custom Fields (if needed)
- [ ] WP REST API enabled (default)
- [ ] Security plugin (Wordfence/Sucuri)

### Configuration
- [ ] Permalinks: Post name
- [ ] Timezone: Client's timezone
- [ ] Date format: Client preference
- [ ] Uploads: Organized by month/year
```

### CORS Configuration

Add to `wp-config.php`:
```php
// Allow requests from frontend
header("Access-Control-Allow-Origin: https://example.com");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
```

### REST API Verification

```bash
# Test API endpoint
curl https://cms.example.com/wp-json/wp/v2/posts

# Should return JSON array of posts
```

---

## Phase 4.5: Environment Variables

### Astro Environment

Create `.env.production`:
```env
PUBLIC_WP_URL=https://cms.example.com
PUBLIC_SITE_URL=https://example.com
```

### Cloudflare Environment Variables

In Cloudflare Pages → Settings → Environment variables:
```
PUBLIC_WP_URL = https://cms.example.com
```

---

## Phase 4.6: SEO & Analytics

### robots.txt

Verify `public/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap-index.xml
```

### Sitemap

Astro sitemap integration auto-generates:
```
https://example.com/sitemap-index.xml
```

Verify all pages are included.

### Analytics (Optional)

Add to MainLayout.astro:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
</script>
```

### Search Console

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property: `https://example.com`
3. Verify via DNS or HTML tag
4. Submit sitemap

---

## Phase 4.7: Client Handoff

### Credentials Document

Create `HANDOFF.md`:

```markdown
# [Project Name] - Website Handoff

## Live Sites

| Purpose | URL |
|---------|-----|
| **Main Website** | https://example.com |
| **WordPress Admin** | https://cms.example.com/wp-admin |

## WordPress Credentials

- **Username:** [admin_username]
- **Password:** [secure_password]
- **Email:** [client@email.com]

## What You Can Edit

### In WordPress:
- ✅ Blog posts (add, edit, delete)
- ✅ Portfolio items
- ✅ SEO settings (RankMath)
- ✅ Media library

### Requires Developer:
- ⚠️ Homepage content
- ⚠️ Service pages
- ⚠️ Navigation structure
- ⚠️ Design changes

## Quick Guides

### Adding a Blog Post
1. Log in to WordPress
2. Go to Posts → Add New
3. Write title and content
4. Set featured image
5. Configure SEO (RankMath panel)
6. Click Publish

### Editing SEO
1. Scroll to RankMath panel below post
2. Edit Focus Keyword
3. Edit Meta Title and Description
4. Check green score

## Support

For changes or issues:
- Email: [your@email.com]
- Response time: Within 24 hours
```

### Training Session (Optional)

15-30 minute walkthrough:
- [ ] WordPress login
- [ ] Adding/editing blog posts
- [ ] Uploading images
- [ ] SEO basics with RankMath
- [ ] What requires developer support

---

## Deployment Checklist

### Pre-Launch
- [ ] Production build successful
- [ ] All pages tested
- [ ] Blog/content pulling correctly
- [ ] Forms working
- [ ] Mobile responsive
- [ ] Performance acceptable

### Deployment
- [ ] Deployed to Cloudflare Pages
- [ ] Custom domain configured
- [ ] SSL active
- [ ] www redirect working

### WordPress
- [ ] Production WordPress running
- [ ] CORS configured
- [ ] RankMath installed
- [ ] Sample content added

### SEO
- [ ] robots.txt present
- [ ] Sitemap generating
- [ ] Google Search Console submitted
- [ ] Analytics installed

### Handoff
- [ ] Credentials documented
- [ ] HANDOFF.md created
- [ ] Training completed (if needed)
- [ ] Client has received all access

---

## Project Complete! 🎉

### Final Deliverables

| Item | Status |
|------|--------|
| Live website | ✅ [example.com] |
| WordPress CMS | ✅ [cms.example.com] |
| GitHub repository | ✅ [link] |
| Documentation | ✅ HANDOFF.md |
| Stitch project | ✅ [stitch link] |

### Maintenance Notes

**Automatic updates:**
- Push to GitHub → auto-deploys to Cloudflare
- WordPress content → live on next build/fetch

**Monthly tasks:**
- WordPress plugin updates
- Security patches
- Performance monitoring

---

## Archive Project Files

Store for future reference:
```
project-archive/
├── PROJECT.md
├── DESIGN.md
├── HANDOFF.md
├── stitch.json
├── stitch-exports/
└── site/ (or GitHub link)
```

---
name: stage-0-setup
description: Prerequisites installation and environment setup for Stitch website delivery. No development - only tooling setup.
allowed-tools:
  - "Bash"
  - "Read"
  - "Write"
---

# Stage 0: Environment Setup

**Purpose:** Install all prerequisites and verify access before starting any project work.

> ⚠️ **This skill does NOT create any project files or code.** It only prepares the development environment.

---

## Prerequisites Checklist

Run through this checklist to ensure the environment is ready:

### 1. Core Tools

```bash
# Check Node.js (18+ required)
node --version

# Check npm
npm --version

# Check Git
git --version
```

**If missing:**
```bash
# macOS
brew install node git

# Or use nvm for Node
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
```

### 2. GitHub CLI

```bash
# Check if installed
gh --version

# If missing
brew install gh

# Authenticate
gh auth login --web
```

### 3. Cloudflare CLI (Wrangler)

```bash
# Check if installed
npx wrangler --version

# Login to Cloudflare
npx wrangler login
```

### 4. Stitch MCP Access

**Verify Stitch MCP is configured:**
1. Check `~/.gemini/settings.json` contains Stitch MCP configuration
2. Test with: `mcp_stitch_list_projects`

**If not configured:**
1. Get API key from [stitch.withgoogle.com/mcp](https://stitch.withgoogle.com/mcp)
2. Add to settings:
```json
{
  "mcpServers": {
    "stitch": {
      "url": "https://stitch.withgoogle.com/mcp/sse",
      "apiKey": "YOUR_API_KEY"
    }
  }
}
```

### 5. WordPress Access (if using CMS)

**Required credentials:**
- WordPress admin URL (e.g., `https://cms.clientsite.com/wp-admin`)
- Admin username and password
- REST API access enabled

**Verify REST API:**
```bash
curl https://your-wp-site.com/wp-json/wp/v2/posts
```

---

## Optional Tools

### Image Generation
For AI-generated images when client doesn't provide assets:
- Access to image generation API (Gemini, DALL-E, etc.)
- Or use stock image services

### Local Development
```bash
# Live server for testing
npm install -g serve

# Or use Astro's built-in dev server (installed per-project)
```

---

## Environment Verification Script

Run this to verify everything is ready:

```bash
#!/bin/bash
echo "=== Stage 0: Environment Check ==="

# Node
if command -v node &> /dev/null; then
    echo "✅ Node.js: $(node --version)"
else
    echo "❌ Node.js not found"
fi

# Git
if command -v git &> /dev/null; then
    echo "✅ Git: $(git --version)"
else
    echo "❌ Git not found"
fi

# GitHub CLI
if command -v gh &> /dev/null; then
    echo "✅ GitHub CLI: $(gh --version | head -1)"
else
    echo "⚠️ GitHub CLI not found (optional)"
fi

# Wrangler
if npx wrangler --version &> /dev/null; then
    echo "✅ Wrangler available"
else
    echo "⚠️ Wrangler not found (needed for deployment)"
fi

echo "=== Check Complete ==="
```

---

## Output

After completing Stage 0, you should have:

| Tool | Status | Purpose |
|------|--------|---------|
| Node.js 18+ | ✅ | Runtime |
| npm | ✅ | Package manager |
| Git | ✅ | Version control |
| GitHub CLI | ✅ | Repo management |
| Wrangler | ✅ | Cloudflare deployment |
| Stitch MCP | ✅ | AI design generation |

---

## Next Step

Once all prerequisites are verified, proceed to:
→ **Stage 1: Discovery & Planning** (`stage-1-discovery`)

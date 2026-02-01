# Stage 0: Prerequisites Checklist

Use this checklist to verify all prerequisites before starting a project.

## Core Tools

- [ ] **Node.js 18+**
  - Check: `node --version`
  - Install: `brew install node` or use nvm

- [ ] **npm**
  - Check: `npm --version`
  - Comes with Node.js

- [ ] **Git**
  - Check: `git --version`
  - Install: `brew install git`

## Optional Tools

- [ ] **GitHub CLI**
  - Check: `gh --version`
  - Install: `brew install gh`
  - Auth: `gh auth login --web`

- [ ] **Cloudflare Wrangler**
  - Check: `npx wrangler --version`
  - Auth: `npx wrangler login`

## Stitch MCP

- [ ] **Stitch MCP configured**
  - Check: Run `mcp_stitch_list_projects`
  - Config location: `~/.gemini/settings.json`

## Verification

Run the verification script:
```bash
bash scripts/verify-environment.sh
```

All items should show ✅ before proceeding to Stage 1.

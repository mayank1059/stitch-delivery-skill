#!/bin/bash
# Environment verification script for Stage 0

echo "=== Stitch Delivery: Environment Check ==="
echo ""

# Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    MAJOR_VERSION=$(echo $NODE_VERSION | cut -d'.' -f1 | tr -d 'v')
    if [ "$MAJOR_VERSION" -ge 18 ]; then
        echo "✅ Node.js: $NODE_VERSION"
    else
        echo "⚠️ Node.js: $NODE_VERSION (18+ recommended)"
    fi
else
    echo "❌ Node.js not found"
    echo "   Install: brew install node"
fi

# npm
if command -v npm &> /dev/null; then
    echo "✅ npm: $(npm --version)"
else
    echo "❌ npm not found"
fi

# Git
if command -v git &> /dev/null; then
    echo "✅ Git: $(git --version | cut -d' ' -f3)"
else
    echo "❌ Git not found"
    echo "   Install: brew install git"
fi

# GitHub CLI
if command -v gh &> /dev/null; then
    if gh auth status &> /dev/null; then
        echo "✅ GitHub CLI: authenticated"
    else
        echo "⚠️ GitHub CLI: installed but not authenticated"
        echo "   Run: gh auth login"
    fi
else
    echo "⚠️ GitHub CLI not found (optional)"
    echo "   Install: brew install gh"
fi

# Wrangler
if npx wrangler --version &> /dev/null 2>&1; then
    echo "✅ Wrangler: available"
else
    echo "⚠️ Wrangler not found (needed for deployment)"
    echo "   Run: npx wrangler login"
fi

echo ""
echo "=== Check Complete ==="

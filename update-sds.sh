#!/bin/bash

# Simple Design System Update Script
# This script helps you manually update SDS components from upstream

echo "🔄 Simple Design System Update Helper"
echo "======================================"

# Check if git is clean
if [[ -n $(git status --porcelain) ]]; then
    echo "❌ Warning: You have uncommitted changes. Please commit or stash them first."
    git status --short
    exit 1
fi

echo "📥 Fetching latest changes from Figma SDS..."
git fetch figma-sds-upstream

echo "📊 Changes available in upstream:"
git log HEAD..figma-sds-upstream/main --oneline --no-merges | head -10

echo ""
echo "🔍 Files that have changed in upstream:"
git diff --name-only figma-sds-upstream/main HEAD -- figma-sds/

echo ""
echo "Available update options:"
echo "1. Use git subtree (recommended):"
echo "   git subtree pull --prefix=figma-sds figma-sds-upstream main --squash"
echo ""
echo "2. Manual selective updates:"
echo "   - Review changes with: git diff figma-sds-upstream/main HEAD -- figma-sds/"
echo "   - Apply specific files manually"
echo ""
echo "3. Full replacement (destructive):"
echo "   - Backup your customizations first"
echo "   - Replace specific components you want to update"

echo ""
read -p "🤔 Do you want to proceed with git subtree pull? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🚀 Updating SDS with git subtree..."
    git subtree pull --prefix=figma-sds figma-sds-upstream main --squash
    echo "✅ Update complete! Please test your application."
else
    echo "ℹ️  Update cancelled. Use the commands above when you're ready."
fi 
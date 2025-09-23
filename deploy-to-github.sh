#!/bin/bash

# Script untuk deploy Deutsch Lernen Platform ke GitHub
# Usage: ./deploy-to-github.sh <github-username> <repository-name>

set -e

# Check parameters
if [ $# -ne 2 ]; then
    echo "Usage: ./deploy-to-github.sh <github-username> <repository-name>"
    echo "Example: ./deploy-to-github.sh myusername deutsch-lernen-platform"
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME=$2
REPO_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo "🚀 Deploying Deutsch Lernen Platform to GitHub..."
echo "Repository: $REPO_URL"

# Check if git is initialized
if [ ! -d .git ]; then
    echo "❌ Git repository not found. Please run 'git init' first."
    exit 1
fi

# Check if there are uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo "📝 Found uncommitted changes. Committing them..."
    git add .
    git commit -m "Final commit before GitHub deploy"
fi

# Add remote origin
echo "🔗 Adding remote origin..."
git remote add origin $REPO_URL 2>/dev/null || git remote set-url origin $REPO_URL

# Push to GitHub
echo "📤 Pushing to GitHub..."
git push -u origin master

echo "✅ Successfully deployed to GitHub!"
echo "🔗 Repository URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""
echo "Next steps:"
echo "1. Visit your repository: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo "2. Configure repository settings"
echo "3. Add README if needed"
echo "4. Set up GitHub Pages for deployment (optional)"
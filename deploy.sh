#!/bin/bash

# CSV Master - Quick Deployment Script
# This script helps you deploy to GitHub and Cloudflare Pages

echo "🚀 CSV Master Deployment Helper"
echo "================================"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

# Check if .gitignore exists
if [ ! -f .gitignore ]; then
    echo "⚠️  No .gitignore found. Please create one first."
    exit 1
fi

# Add all files
echo ""
echo "📝 Adding files to git..."
git add .

# Show status
echo ""
echo "📊 Git status:"
git status --short

# Commit
echo ""
read -p "Enter commit message (or press Enter for default): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="Deploy CSV Master"
fi

git commit -m "$commit_msg"
echo "✅ Changes committed"

# Check if remote exists
if git remote | grep -q origin; then
    echo ""
    echo "✅ Remote 'origin' already configured"
    echo "📤 Pushing to GitHub..."
    git push origin main
    echo "✅ Pushed to GitHub"
else
    echo ""
    echo "⚠️  No remote repository configured"
    echo ""
    echo "Please follow these steps:"
    echo "1. Create a new repository on GitHub: https://github.com/new"
    echo "2. Name it: csv-master"
    echo "3. Don't initialize with README"
    echo "4. Copy the repository URL"
    echo ""
    read -p "Enter your GitHub repository URL: " repo_url
    
    if [ ! -z "$repo_url" ]; then
        git remote add origin "$repo_url"
        git branch -M main
        git push -u origin main
        echo "✅ Pushed to GitHub"
    else
        echo "⚠️  No URL provided. You can push manually later with:"
        echo "   git remote add origin YOUR_REPO_URL"
        echo "   git push -u origin main"
    fi
fi

echo ""
echo "🎉 Deployment Complete!"
echo ""
echo "Next steps:"
echo "1. Go to https://dash.cloudflare.com/"
echo "2. Create a Pages project"
echo "3. Connect your GitHub repository"
echo "4. Set build directory to: public"
echo "5. Deploy!"
echo ""
echo "📖 Full guide: See DEPLOYMENT-GUIDE.md"
echo ""

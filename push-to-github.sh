#!/bin/bash

echo "📦 Pushing VMOTA Website to GitHub"
echo "==================================="
echo ""

# Check if remote exists
if git remote | grep -q "origin"; then
    echo "Remote 'origin' already exists. Removing..."
    git remote remove origin
fi

echo "Enter your GitHub username:"
read GITHUB_USERNAME

echo ""
echo "Setting up remote repository..."
git remote add origin "https://github.com/$GITHUB_USERNAME/vmota-redesign.git"

echo ""
echo "Pushing to GitHub..."
echo "(You may be prompted for your GitHub credentials)"
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Success! Your repository is now on GitHub:"
    echo "   https://github.com/$GITHUB_USERNAME/vmota-redesign"
    echo ""
    echo "Next steps:"
    echo "1. Visit your repository on GitHub"
    echo "2. Add a description and topics"
    echo "3. Consider adding GitHub Pages for hosting"
else
    echo ""
    echo "❌ Push failed. Please ensure:"
    echo "1. You've created a repository named 'vmota-redesign' on GitHub"
    echo "2. The repository is empty (no README, license, or .gitignore)"
    echo "3. You have the correct credentials"
    echo ""
    echo "To create a repository on GitHub:"
    echo "1. Go to https://github.com/new"
    echo "2. Name it 'vmota-redesign'"
    echo "3. Leave it empty (don't initialize with README)"
    echo "4. Run this script again"
fi
#!/usr/bin/env bash
# Helper script to push the RAKYC project to GitHub and enable Pages.
# Usage: ./push-to-github.sh <github-repo-name>

set -e
if [ -z "$1" ]; then
  echo "Usage: $0 <repo-name>"
  exit 1
fi
REPO=$1

if command -v gh >/dev/null 2>&1; then
  echo "Creating repository $REPO via gh..."
  gh repo create "$REPO" --public --source=. --remote=origin --push
  echo "Repository created and pushed. GitHub Pages will deploy via Actions on push to main."
else
  echo "GitHub CLI (gh) not found. Follow these manual steps:"
  echo "1) Create a new repository on GitHub named: $REPO"
  echo "2) Run the following commands:" 
  echo "   git remote add origin https://github.com/<your-username>/$REPO.git"
  echo "   git branch -M main"
  echo "   git push -u origin main"
  echo "After pushing, the GitHub Actions workflow will publish the site to Pages."
fi

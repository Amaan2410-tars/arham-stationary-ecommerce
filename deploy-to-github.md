# Deploy to GitHub - Step by Step Commands

Run these commands in your terminal to deploy to GitHub:

## Step 1: Initialize Git

```bash
git init
```

## Step 2: Add All Files

```bash
git add .
```

## Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: Arham Stationary e-commerce app"
```

## Step 4: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click the **"+"** icon → **"New repository"**
3. Repository name: `arham-stationary-ecommerce` (or your choice)
4. Description: "E-commerce website for Arham Stationary & Disposal"
5. Choose **Public** or **Private**
6. **DO NOT** check "Initialize with README" (we already have files)
7. Click **"Create repository"**

## Step 5: Connect to GitHub

After creating the repository, GitHub will show you commands. Run these:

```bash
# Replace YOUR_USERNAME and REPO_NAME with your actual values
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/john-doe/arham-stationary-ecommerce.git
git branch -M main
git push -u origin main
```

## Step 6: Verify

- Go to your GitHub repository
- Verify all files are uploaded
- Check that `.env.local` is NOT visible (it should be in .gitignore)

## Next: Deploy to Netlify

After pushing to GitHub, follow the steps in `DEPLOY_NETLIFY.md` to deploy to Netlify.

## Quick Reference

```bash
# Initialize
git init
git add .
git commit -m "Initial commit"

# Connect to GitHub (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main

# For future updates
git add .
git commit -m "Description of changes"
git push origin main
```

---

**Need help?** See `DEPLOY_NETLIFY.md` for complete deployment guide.


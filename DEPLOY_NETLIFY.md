# Deploy to GitHub and Netlify

This guide will walk you through deploying your e-commerce application to GitHub and then to Netlify.

## Prerequisites

- GitHub account (free)
- Netlify account (free)
- Supabase project set up (for production)
- Git installed on your computer

## Step 1: Prepare Your Project for GitHub

### 1.1 Initialize Git Repository (if not already done)

```bash
# Check if git is already initialized
git status

# If not initialized, run:
git init
```

### 1.2 Create .gitignore (Already exists, but verify)

Make sure `.gitignore` includes:
- `node_modules/`
- `.env.local`
- `.env`
- `dist/`
- Other sensitive files

### 1.3 Commit Your Code

```bash
# Add all files
git add .

# Commit with a message
git commit -m "Initial commit: Arham Stationary e-commerce app"
```

## Step 2: Create GitHub Repository

### 2.1 Create Repository on GitHub

1. Go to [github.com](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in repository details:
   - **Repository name**: `arham-stationary-ecommerce` (or your choice)
   - **Description**: "E-commerce website for Arham Stationary & Disposal"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### 2.2 Push Code to GitHub

GitHub will show you commands. Run these in your terminal:

```bash
# Add remote repository (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename main branch if needed
git branch -M main

# Push code to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/john-doe/arham-stationary-ecommerce.git
git branch -M main
git push -u origin main
```

### 2.3 Verify Upload

- Go to your GitHub repository
- Verify all files are uploaded
- Check that `.env.local` is NOT in the repository (it should be in .gitignore)

## Step 3: Deploy to Netlify

### 3.1 Create Netlify Account

1. Go to [netlify.com](https://netlify.com)
2. Click **"Sign up"**
3. Choose **"Sign up with GitHub"** (easiest option)
4. Authorize Netlify to access your GitHub account

### 3.2 Deploy from GitHub

1. In Netlify dashboard, click **"Add new site"**
2. Select **"Import an existing project"**
3. Choose **"Deploy with GitHub"**
4. Authorize Netlify (if not already done)
5. Select your repository: `arham-stationary-ecommerce` (or your repo name)
6. Click **"Connect"**

### 3.3 Configure Build Settings

Netlify should auto-detect Vite settings, but verify:

**Build settings:**
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: `18` or `20` (if available)

If auto-detection doesn't work, click **"Show advanced"** and set:
- Base directory: `./` (leave empty or use `./`)
- Build command: `npm run build`
- Publish directory: `dist`

### 3.4 Configure Environment Variables

**IMPORTANT**: Add your Supabase credentials here!

1. Before deploying, click **"Show advanced"** → **"New variable"**
2. Add environment variables:
   - **Key**: `VITE_SUPABASE_URL`
   - **Value**: Your Supabase project URL
   - Click **"Add variable"**
3. Add second variable:
   - **Key**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: Your Supabase anon key
   - Click **"Add variable"**

**⚠️ Security Note**: Never commit these to GitHub! Only add them in Netlify.

### 3.5 Deploy

1. Click **"Deploy site"**
2. Wait for build to complete (2-3 minutes)
3. Netlify will show your site URL (e.g., `https://random-name-123.netlify.app`)

## Step 4: Configure Netlify Site

### 4.1 Change Site Name (Optional)

1. Go to **Site settings** → **Change site name**
2. Enter a custom name (e.g., `arham-stationary`)
3. Your site URL will be: `https://arham-stationary.netlify.app`

### 4.2 Configure Custom Domain (Optional)

1. Go to **Domain settings**
2. Click **"Add custom domain"**
3. Follow instructions to add your domain
4. Configure DNS settings as instructed

### 4.3 Enable HTTPS

- Netlify automatically provides HTTPS
- No additional configuration needed

## Step 5: Configure Supabase for Production

### 5.1 Update Supabase CORS Settings

1. Go to Supabase Dashboard → **Settings** → **API**
2. Add your Netlify URL to **Allowed CORS origins**:
   - `https://your-site.netlify.app`
   - `https://your-site.netlify.app/*`
3. Click **"Save"**

### 5.2 Update RLS Policies (if needed)

- RLS policies should work as-is
- Verify policies allow public access where needed
- Check that admin routes require authentication

### 5.3 Test Production Site

1. Visit your Netlify URL
2. Test customer features:
   - Browse products
   - Add to cart
   - Checkout
3. Test admin dashboard:
   - Go to `/admin/login`
   - Login with your admin credentials
   - Test all admin features

## Step 6: Continuous Deployment

### 6.1 Automatic Deployments

Netlify automatically deploys when you push to GitHub:
- Push to `main` branch → Deploys to production
- Create pull request → Creates preview deployment

### 6.2 Deploy Preview

- Every pull request gets a preview URL
- Test changes before merging to main
- Preview deployments use the same environment variables

## Step 7: Update Code and Redeploy

### 7.1 Make Changes Locally

```bash
# Make your changes
# Test locally
npm run dev
```

### 7.2 Commit and Push

```bash
# Add changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push origin main
```

### 7.3 Netlify Auto-Deploys

- Netlify detects the push
- Automatically builds and deploys
- Takes 2-3 minutes
- You'll get a notification when done

## Troubleshooting

### Issue: Build Fails

**Check build logs:**
1. Go to Netlify Dashboard → **Deploys**
2. Click on failed deploy
3. Check build logs for errors

**Common issues:**
- Missing environment variables
- Build command incorrect
- Node version mismatch
- Missing dependencies

**Solution:**
- Verify environment variables are set
- Check `package.json` scripts
- Verify Node version in Netlify settings

### Issue: Environment Variables Not Working

**Solution:**
1. Go to Netlify → **Site settings** → **Environment variables**
2. Verify variables are set correctly
3. Variable names must start with `VITE_` for Vite
4. Redeploy after adding variables

### Issue: Cannot Connect to Supabase

**Solution:**
1. Verify Supabase URL and key are correct
2. Check CORS settings in Supabase
3. Verify RLS policies allow access
4. Check browser console for errors

### Issue: 404 Errors on Refresh

**Solution:**
1. Create `netlify.toml` file in project root
2. Add redirect rules (see below)

## Step 8: Configure Redirects (Important for SPA)

### 8.1 Create netlify.toml

Create a file named `netlify.toml` in your project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This ensures React Router works correctly on Netlify.

### 8.2 Commit and Push

```bash
git add netlify.toml
git commit -m "Add Netlify redirects configuration"
git push origin main
```

Netlify will automatically redeploy.

## Step 9: Monitor and Maintain

### 9.1 Monitor Deployments

- Check Netlify dashboard for deploy status
- Review build logs for warnings
- Monitor site performance

### 9.2 Set Up Notifications

1. Go to **Site settings** → **Notifications**
2. Configure email notifications for:
   - Deploy success/failure
   - Deploy previews
   - Form submissions (if added)

### 9.3 Analytics (Optional)

1. Go to **Analytics** in Netlify
2. Enable Netlify Analytics (paid) or use Google Analytics
3. Monitor site traffic and performance

## Security Checklist

- [ ] Environment variables are set in Netlify (not in code)
- [ ] `.env.local` is in `.gitignore`
- [ ] Supabase CORS is configured
- [ ] RLS policies are enabled
- [ ] HTTPS is enabled (automatic on Netlify)
- [ ] Admin credentials are secure
- [ ] API keys are not exposed

## Summary

✅ **GitHub Repository**: Code is version controlled
✅ **Netlify Deployment**: Site is live and accessible
✅ **Continuous Deployment**: Auto-deploys on push
✅ **Environment Variables**: Securely configured
✅ **HTTPS**: Automatically enabled
✅ **Custom Domain**: Optional but available

## Useful Links

- **Netlify Dashboard**: https://app.netlify.com
- **GitHub Repository**: https://github.com/YOUR_USERNAME/REPO_NAME
- **Supabase Dashboard**: https://supabase.com/dashboard
- **Netlify Docs**: https://docs.netlify.com

## Next Steps

1. ✅ Deploy to Netlify
2. Test all features on production
3. Set up custom domain (optional)
4. Configure analytics
5. Set up monitoring
6. Regular backups of Supabase database

## Support

If you encounter issues:
- Check Netlify build logs
- Check browser console for errors
- Verify environment variables
- Check Supabase logs
- Review Netlify documentation

Congratulations! Your e-commerce site is now live on Netlify! 🎉


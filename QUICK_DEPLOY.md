# Quick Deploy to GitHub + Netlify

## 🚀 Fast Deployment (10 minutes)

### Step 1: Push to GitHub (3 minutes)

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Arham Stationary e-commerce"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Netlify (5 minutes)

1. **Go to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Sign up with GitHub

2. **Import Repository**
   - Click "Add new site" → "Import an existing project"
   - Select "Deploy with GitHub"
   - Choose your repository
   - Click "Connect"

3. **Configure Build**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Show advanced"

4. **Add Environment Variables**
   - Add `VITE_SUPABASE_URL` = your Supabase URL
   - Add `VITE_SUPABASE_ANON_KEY` = your Supabase key
   - Click "Deploy site"

### Step 3: Configure Supabase (2 minutes)

1. **Update CORS**
   - Go to Supabase → Settings → API
   - Add Netlify URL to CORS origins:
     - `https://your-site.netlify.app`
   - Click "Save"

2. **Test Site**
   - Visit your Netlify URL
   - Test all features

## ✅ Done!

Your site is now live at: `https://your-site.netlify.app`

## 🔄 Continuous Deployment

- Push to GitHub → Auto-deploys to Netlify
- Every commit = automatic deployment
- Pull requests = preview deployments

## 📝 Next Steps

- [ ] Test all features on production
- [ ] Set up custom domain (optional)
- [ ] Configure analytics (optional)
- [ ] Set up monitoring

## 🆘 Troubleshooting

**Build fails?**
- Check Netlify build logs
- Verify environment variables
- Check build command

**Site not working?**
- Verify Supabase CORS settings
- Check environment variables
- Review browser console

## 📚 Detailed Guide

For complete instructions, see [DEPLOY_NETLIFY.md](DEPLOY_NETLIFY.md)

---

**That's it!** Your e-commerce site is now live! 🎉


# Deployment Checklist - GitHub + Netlify

Use this checklist to ensure a smooth deployment process.

## Pre-Deployment

- [ ] Code is tested locally and working
- [ ] Supabase project is set up and configured
- [ ] Environment variables are documented (but not committed)
- [ ] `.env.local` is in `.gitignore`
- [ ] All sensitive data is excluded from git
- [ ] `netlify.toml` is created (already done)

## GitHub Setup

- [ ] Git repository is initialized
- [ ] All files are committed
- [ ] GitHub account is created
- [ ] New repository is created on GitHub
- [ ] Code is pushed to GitHub
- [ ] Repository is verified (all files uploaded)
- [ ] `.env.local` is NOT in repository

## Netlify Setup

- [ ] Netlify account is created
- [ ] GitHub repository is connected to Netlify
- [ ] Build settings are configured:
  - [ ] Build command: `npm run build`
  - [ ] Publish directory: `dist`
  - [ ] Node version: 18 or 20
- [ ] Environment variables are added:
  - [ ] `VITE_SUPABASE_URL`
  - [ ] `VITE_SUPABASE_ANON_KEY`
- [ ] Initial deployment is successful
- [ ] Site URL is accessible

## Supabase Configuration

- [ ] CORS settings are updated with Netlify URL
- [ ] RLS policies are verified
- [ ] Storage buckets are configured
- [ ] Admin user is created
- [ ] Database schema is set up

## Testing

- [ ] Site loads correctly
- [ ] Customer features work:
  - [ ] Browse products
  - [ ] Add to cart
  - [ ] Checkout
  - [ ] Generate invoice
- [ ] Admin dashboard works:
  - [ ] Can login
  - [ ] Dashboard loads
  - [ ] Product management works
  - [ ] Order management works
  - [ ] POS billing works
  - [ ] Reports work
- [ ] Navigation works (no 404 errors)
- [ ] All routes work correctly

## Post-Deployment

- [ ] Custom domain is configured (optional)
- [ ] Site name is updated (optional)
- [ ] HTTPS is enabled (automatic)
- [ ] Analytics are set up (optional)
- [ ] Notifications are configured
- [ ] Documentation is updated with production URL

## Security

- [ ] Environment variables are secure
- [ ] No API keys in code
- [ ] `.env.local` is not committed
- [ ] Supabase credentials are protected
- [ ] RLS policies are enabled
- [ ] Admin credentials are secure

## Monitoring

- [ ] Build logs are monitored
- [ ] Error logs are checked
- [ ] Site performance is monitored
- [ ] Supabase usage is monitored
- [ ] Backup strategy is in place

## Maintenance

- [ ] Regular backups are scheduled
- [ ] Dependencies are updated regularly
- [ ] Security updates are applied
- [ ] Performance is optimized
- [ ] Documentation is maintained

## Quick Commands

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git push -u origin main

# After Netlify setup, push changes
git add .
git commit -m "Update for deployment"
git push origin main
```

## Troubleshooting

If deployment fails:
1. Check Netlify build logs
2. Verify environment variables
3. Check build command and publish directory
4. Verify Node version
5. Check for errors in browser console
6. Verify Supabase connection

## Support Resources

- **Netlify Docs**: https://docs.netlify.com
- **GitHub Docs**: https://docs.github.com
- **Supabase Docs**: https://supabase.com/docs
- **Netlify Support**: https://www.netlify.com/support/

## Notes

- Netlify automatically deploys on git push
- Preview deployments are created for pull requests
- Environment variables can be updated in Netlify dashboard
- Site can be rolled back to previous deployments
- Custom domains can be added anytime

---

✅ **Ready to deploy?** Follow the steps in `DEPLOY_NETLIFY.md`


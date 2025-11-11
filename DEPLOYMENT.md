# Deployment Guide

## Prerequisites

1. Node.js (v18 or higher)
2. A Supabase account
3. A Vercel account (for frontend hosting)
4. GitHub account (for version control)

## Step 1: Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully initialized
3. Go to **SQL Editor** and run the SQL from `supabase/schema.sql`
4. Go to **Settings > API** and copy:
   - Project URL
   - Anon/public key
5. Go to **Storage** and create two buckets:
   - `product-images` (public bucket)
   - `invoices` (private bucket)
6. Set up authentication:
   - Go to **Authentication > Users**
   - Create a new user with email and password
   - This will be your admin account

## Step 2: Set Up Local Environment

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser

## Step 3: Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Login to Vercel:
   ```bash
   vercel login
   ```
3. Deploy:
   ```bash
   vercel
   ```
4. Follow the prompts and add environment variables when asked

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **New Project**
4. Import your GitHub repository
5. Configure the project:
   - Framework Preset: Vite
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add environment variables:
   - `VITE_SUPABASE_URL` - Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` - Your Supabase anon key
7. Click **Deploy**

## Step 4: Configure Supabase Storage Policies

After deployment, you need to update the storage policies to allow public access to product images:

1. Go to Supabase Dashboard > Storage > Policies
2. For `product-images` bucket, create a policy:
   - Policy name: "Public Access"
   - Allowed operation: SELECT
   - Policy definition: `true`
3. For `invoices` bucket, keep it private (only authenticated users can access)

## Step 5: Update RLS Policies (if needed)

If you need to adjust Row Level Security policies:

1. Go to Supabase Dashboard > Authentication > Policies
2. Review and update policies as needed for your use case

## Step 6: Test the Deployment

1. Visit your Vercel deployment URL
2. Test the customer website:
   - Browse products
   - Add items to cart
   - Complete checkout
   - Download invoice
3. Test the admin dashboard:
   - Go to `/admin/login`
   - Login with your admin credentials
   - Test all admin features

## Troubleshooting

### Issue: Environment variables not working

- Make sure you've added them in Vercel dashboard
- Redeploy after adding environment variables
- Check that variable names start with `VITE_`

### Issue: Cannot upload images

- Check that storage buckets are created
- Verify storage policies are set correctly
- Check file size limits in Supabase

### Issue: Authentication not working

- Verify Supabase URL and keys are correct
- Check that RLS policies allow the operations you need
- Verify user is created in Supabase Auth

### Issue: PDF generation not working

- Check that jsPDF is installed
- Verify browser supports PDF generation
- Check console for errors

## Post-Deployment Checklist

- [ ] Supabase database schema is set up
- [ ] Storage buckets are created
- [ ] Environment variables are configured
- [ ] Admin user is created
- [ ] Sample products are imported
- [ ] Customer website is working
- [ ] Admin dashboard is accessible
- [ ] POS system is functional
- [ ] Invoice generation is working
- [ ] CSV import/export is working

## Maintenance

### Regular Tasks

1. Monitor Supabase usage and limits
2. Backup database regularly
3. Update dependencies regularly
4. Monitor error logs in Vercel
5. Review and update product inventory

### Updates

1. Make changes locally
2. Test thoroughly
3. Push to GitHub
4. Vercel will automatically redeploy
5. Test production deployment

## Support

For issues or questions:
- Check Supabase documentation: https://supabase.com/docs
- Check Vercel documentation: https://vercel.com/docs
- Review error logs in both platforms


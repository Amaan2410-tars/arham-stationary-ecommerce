# Switching from Mock Mode to Real Supabase

## Step-by-Step Guide

### Step 1: Create Supabase Project

1. **Go to Supabase**
   - Visit [https://supabase.com](https://supabase.com)
   - Sign up or log in to your account

2. **Create New Project**
   - Click "New Project"
   - Enter project details:
     - **Name**: Arham Stationary (or any name you prefer)
     - **Database Password**: Choose a strong password (save it!)
     - **Region**: Choose the closest region to you
     - **Pricing Plan**: Free tier is fine for starting

3. **Wait for Setup**
   - Project setup takes 2-3 minutes
   - Wait until you see "Project is ready"

### Step 2: Set Up Database Schema

1. **Go to SQL Editor**
   - In your Supabase project dashboard
   - Click on "SQL Editor" in the left sidebar

2. **Run the Schema SQL**
   - Click "New Query"
   - Open the file `supabase/schema.sql` from this project
   - Copy the entire contents
   - Paste it into the SQL Editor
   - Click "Run" or press `Ctrl+Enter`
   - Wait for "Success" message

   This will create:
   - All database tables (products, orders, invoices, pos_sales, users)
   - Row Level Security (RLS) policies
   - Sample products (10 items)

### Step 3: Create Storage Buckets

1. **Go to Storage**
   - Click on "Storage" in the left sidebar
   - Click "New Bucket"

2. **Create `product-images` Bucket**
   - **Name**: `product-images`
   - **Public bucket**: ✅ Check this (toggle ON)
   - Click "Create bucket"

3. **Create `invoices` Bucket**
   - Click "New Bucket" again
   - **Name**: `invoices`
   - **Public bucket**: ❌ Leave this unchecked (private)
   - Click "Create bucket"

4. **Set Storage Policies** (if needed)
   - Go to "Policies" tab in each bucket
   - For `product-images`: Ensure public read access
   - For `invoices`: Ensure authenticated read/write access

### Step 4: Get API Credentials

1. **Go to Settings > API**
   - Click on "Settings" (gear icon) in the left sidebar
   - Click on "API"

2. **Copy Credentials**
   - **Project URL**: Copy the "Project URL" (looks like `https://xxxxx.supabase.co`)
   - **anon public key**: Copy the "anon public" key (long string starting with `eyJ...`)

   ⚠️ **Important**: Keep these credentials secure!

### Step 5: Create Admin User

1. **Go to Authentication**
   - Click on "Authentication" in the left sidebar
   - Click on "Users" tab

2. **Create User**
   - Click "Add User" or "Create User"
   - **Email**: Enter your admin email (e.g., `admin@arhamstationary.com`)
   - **Password**: Enter a strong password
   - **Auto Confirm User**: ✅ Check this
   - Click "Create User"

3. **Note Your Credentials**
   - Save your email and password
   - You'll use these to login to the admin dashboard

### Step 6: Configure Environment Variables

1. **Create `.env.local` File**
   - In your project root directory
   - Create a file named `.env.local`
   - Add the following:

   ```env
   VITE_SUPABASE_URL=your_project_url_here
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

2. **Replace with Your Credentials**
   - Replace `your_project_url_here` with your Project URL from Step 4
   - Replace `your_anon_key_here` with your anon key from Step 4

   Example:
   ```env
   VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.example_key_here
   ```

3. **Save the File**
   - Make sure the file is saved as `.env.local` (not `.env.local.txt`)
   - The file should be in the root directory (same level as `package.json`)

### Step 7: Restart Development Server

1. **Stop Current Server**
   - If the server is running, press `Ctrl+C` in the terminal

2. **Start Server Again**
   ```bash
   npm run dev
   ```

3. **Verify Switch**
   - Open browser console (F12)
   - You should see: `✅ Using Real Supabase`
   - Mock mode messages should be gone

### Step 8: Test the Application

1. **Test Customer Website**
   - Visit `http://localhost:3000`
   - Browse products (should see the 10 sample products)
   - Add items to cart
   - Try checkout

2. **Test Admin Dashboard**
   - Visit `http://localhost:3000/admin/login`
   - Login with your admin credentials from Step 5
   - Test all admin features:
     - Dashboard
     - Products management
     - Orders
     - Invoices
     - POS billing
     - Reports

3. **Verify Data Persistence**
   - Add a product in admin dashboard
   - Refresh the page
   - Product should still be there (stored in Supabase, not localStorage)

### Step 9: Upload Product Images (Optional)

1. **Go to Storage > product-images**
   - In Supabase dashboard
   - Click on "product-images" bucket
   - Click "Upload file"
   - Upload product images
   - Copy the public URL of uploaded images

2. **Update Products**
   - Go to admin dashboard > Products
   - Edit products and add image URLs
   - Or update the `image_url` field in the database

## Verification Checklist

- [ ] Supabase project created
- [ ] Database schema executed successfully
- [ ] Storage buckets created (`product-images` and `invoices`)
- [ ] Admin user created
- [ ] `.env.local` file created with credentials
- [ ] Development server restarted
- [ ] Console shows "✅ Using Real Supabase"
- [ ] Can login to admin dashboard
- [ ] Products are visible
- [ ] Can create orders
- [ ] Data persists after refresh

## Troubleshooting

### Issue: Still seeing mock mode messages

**Solution:**
- Check that `.env.local` file exists
- Verify credentials are correct
- Make sure there are no typos
- Restart the development server
- Clear browser cache

### Issue: Cannot connect to Supabase

**Solution:**
- Verify Project URL is correct
- Verify anon key is correct
- Check internet connection
- Check Supabase project is active
- Verify project is not paused

### Issue: Authentication not working

**Solution:**
- Verify user exists in Supabase Auth
- Check email confirmation is not required (or confirm email)
- Verify RLS policies are set correctly
- Check browser console for errors

### Issue: Cannot upload files

**Solution:**
- Verify storage buckets exist
- Check bucket policies
- Verify bucket is set to public (for product-images)
- Check file size limits

### Issue: Database errors

**Solution:**
- Verify schema SQL was executed successfully
- Check Supabase logs for errors
- Verify tables exist in Database > Tables
- Re-run schema SQL if needed

## Migration from Mock Data

If you have data in mock mode that you want to migrate:

1. **Export Mock Data**
   - Use CSV export in admin dashboard
   - Save product data

2. **Import to Supabase**
   - Use CSV import in admin dashboard
   - Or manually add products

3. **Verify Data**
   - Check all products are imported
   - Verify orders and invoices if needed

## Next Steps

1. **Customize Products**
   - Update product images
   - Add more products
   - Update product details

2. **Configure Settings**
   - Update company information
   - Configure payment methods
   - Set up email (if needed)

3. **Deploy to Production**
   - See [DEPLOYMENT.md](DEPLOYMENT.md)
   - Deploy frontend to Vercel
   - Configure production environment variables

## Security Notes

- ⚠️ Never commit `.env.local` to git (it's already in `.gitignore`)
- ⚠️ Keep your Supabase credentials secure
- ⚠️ Use environment variables in production
- ⚠️ Regularly backup your database
- ⚠️ Monitor your Supabase usage and limits

## Support

If you encounter issues:
- Check Supabase documentation: https://supabase.com/docs
- Check browser console for errors
- Verify all steps were completed
- Review [SETUP.md](SETUP.md) for detailed setup instructions


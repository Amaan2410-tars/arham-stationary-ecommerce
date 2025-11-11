# Quick Start Guide

## Installation & Setup (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Supabase

1. Create account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to **SQL Editor** and run `supabase/schema.sql`
4. Go to **Storage** and create buckets:
   - `product-images` (public)
   - `invoices` (private)
5. Go to **Settings > API** and copy:
   - Project URL
   - Anon key
6. Go to **Authentication > Users** and create an admin user

### Step 3: Configure Environment

Create `.env.local`:
```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Step 4: Run the App
```bash
npm run dev
```

Visit `http://localhost:3000`

## Features

### Customer Website
- Browse products
- Add to cart
- Checkout with invoice generation
- Contact page

### Admin Dashboard (`/admin/login`)
- Product management (CRUD)
- Order management
- Invoice management
- POS billing system
- Sales reports
- CSV import/export

## Default Credentials

Use the admin user you created in Supabase Authentication.

## Sample Data

10 sample products are automatically added when you run the SQL script.

## Next Steps

1. Upload product images to Supabase Storage
2. Add more products via admin dashboard
3. Customize company information
4. Deploy to production (see DEPLOYMENT.md)

## Troubleshooting

**Can't connect to Supabase?**
- Check environment variables
- Verify Supabase project is active

**Database errors?**
- Run the SQL script again
- Check Supabase logs

**Authentication issues?**
- Verify user exists in Supabase Auth
- Check RLS policies

For more details, see SETUP.md


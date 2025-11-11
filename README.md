# Arham Stationary & Disposal - E-Commerce Website

A complete full-stack e-commerce application with admin dashboard and POS billing system.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Supabase (Database, Authentication, Storage)
- **Hosting**: Vercel (Frontend) + Supabase (Backend)

## Features

### Customer Website
- Home, Products, Product Details, Cart, Checkout, Contact pages
- Product search and category filtering
- Shopping cart functionality
- Checkout with multiple payment options (COD, UPI, Razorpay)
- PDF invoice generation
- Responsive design with Blue & White theme

### Admin Dashboard
- Secure authentication
- Dashboard with sales overview and stock alerts
- Product management (CRUD operations)
- Order management
- Invoice management
- Sales reports with CSV export
- CSV import for products

### POS Billing System
- Quick billing for walk-in customers
- Real-time inventory updates
- Instant PDF invoice generation
- Manual price adjustments

## Setup Instructions

### Option 1: Quick Start (No Supabase Required) 🚀

You can run the app locally **without Supabase**! It will use mock data stored in your browser.

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **That's it!** The app will automatically use mock mode.

   - Browse products, add to cart, checkout
   - Admin dashboard (login with any email/password)
   - All features work with local storage
   - See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for details

### Option 2: With Supabase (Production Ready)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to SQL Editor and run the SQL from `supabase/schema.sql`
   - Go to Settings > API and copy your URL and anon key
   - Create a `.env.local` file:
     ```env
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

3. **Set Up Storage Buckets**
   - Go to Storage in Supabase Dashboard
   - Create buckets: `product-images` (public) and `invoices` (private)

4. **Create Admin User**
   - Go to Authentication > Users
   - Create a new user (this will be your admin account)

5. **Run Development Server**
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:3000`

## Deployment

### Option 1: Deploy to Netlify (Recommended)

1. **Push to GitHub**
   - Create a GitHub repository
   - Push your code to GitHub
   - See [DEPLOY_NETLIFY.md](DEPLOY_NETLIFY.md) for detailed steps

2. **Deploy to Netlify**
   - Connect GitHub repository to Netlify
   - Add environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   - Deploy automatically on git push
   - See [DEPLOY_NETLIFY.md](DEPLOY_NETLIFY.md) for complete guide

### Option 2: Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy

### Backend (Supabase)

The backend is already hosted on Supabase. Just make sure:
- Database schema is set up
- Storage buckets are created
- RLS policies are enabled
- CORS is configured with your deployment URL

## Project Structure

```
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── lib/           # Utilities and Supabase client
│   ├── context/       # React context providers
│   └── utils/         # Helper functions
├── supabase/          # Database schema and config
└── public/            # Static assets
```

## Contact Information

**Arham Stationary & Disposal**
- Address: 8-1-423/11, Teja Colony Main Rd, Alkapoor Twp Main Rd, near 7 Tombs Road, Hyderabad, Telangana 500104
- Phone: 9533732344
- Email: irfanali55@gmail.com

## Documentation

- [Local Development](LOCAL_DEVELOPMENT.md) - Run without Supabase (Mock Mode)
- [Switch to Real Supabase](SWITCH_TO_SUPABASE.md) - Step-by-step guide to connect to Supabase
- [Quick Switch Guide](QUICK_SWITCH_GUIDE.md) - Quick 5-minute setup
- [Deploy to Netlify](DEPLOY_NETLIFY.md) - Complete GitHub + Netlify deployment guide
- [Deployment Checklist](DEPLOYMENT_CHECKLIST.md) - Deployment checklist
- [Quick Start Guide](QUICKSTART.md) - Get started in 5 minutes
- [Setup Instructions](SETUP.md) - Detailed setup guide with Supabase
- [Deployment Guide](DEPLOYMENT.md) - General deployment guide
- [Project Summary](PROJECT_SUMMARY.md) - Complete feature overview

## License

MIT


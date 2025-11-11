# Local Development Without Supabase

You can run the application locally without connecting to Supabase! The app will automatically use mock data stored in your browser's localStorage.

## Quick Start (No Supabase Required)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Development Server**
   ```bash
   npm run dev
   ```

3. **That's it!** The app will automatically use mock mode since no Supabase credentials are configured.

## How Mock Mode Works

- **Automatic Detection**: If `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are not set, the app automatically uses mock mode
- **Local Storage**: All data is stored in your browser's localStorage
- **Sample Data**: 10 sample products are automatically loaded
- **Full Functionality**: All features work exactly as they would with real Supabase:
  - Browse products
  - Add to cart
  - Checkout
  - Admin dashboard
  - POS billing
  - Invoice generation
  - Product management
  - Order management
  - Reports

## Mock Mode Features

### Customer Website
- ✅ Browse products
- ✅ Search and filter
- ✅ Add to cart
- ✅ Checkout
- ✅ Generate invoices (PDF downloads work)
- ✅ Contact page

### Admin Dashboard
- ✅ Login (use any email/password)
- ✅ Dashboard overview
- ✅ Product management (CRUD)
- ✅ Order management
- ✅ Invoice management
- ✅ POS billing system
- ✅ Sales reports
- ✅ CSV import/export

## Admin Login (Mock Mode)

In mock mode, you can login with **any email and password**. For example:
- Email: `admin@example.com`
- Password: `password123`

The system will automatically create an admin user for you.

## Data Persistence

All data is stored in localStorage with the prefix `mock_`:
- `mock_products` - Product data
- `mock_orders` - Order data
- `mock_invoices` - Invoice data
- `mock_pos_sales` - POS sales data
- `mock_users` - User data
- `mock_currentUser` - Current logged in user

## Resetting Mock Data

To reset all mock data to default:

1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Find Local Storage
4. Delete all keys starting with `mock_`
5. Refresh the page

Or use this in the browser console:
```javascript
Object.keys(localStorage).filter(key => key.startsWith('mock_')).forEach(key => localStorage.removeItem(key))
location.reload()
```

## Switching to Real Supabase

When you're ready to use real Supabase:

1. Create a `.env.local` file:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. Restart the development server

3. The app will automatically switch to real Supabase mode

## Mock Mode Limitations

- **No Real Storage**: PDFs are generated but not uploaded to cloud storage
- **Browser Only**: Data is only stored in your browser, not shared across devices
- **No Real Authentication**: Authentication is simulated
- **No Real Email**: Email functionality is not available
- **Local Only**: Data doesn't persist if you clear browser data

## Testing Features

Mock mode is perfect for:
- ✅ Testing the UI
- ✅ Developing new features
- ✅ Demo purposes
- ✅ Learning the codebase
- ✅ Offline development

## Console Messages

When mock mode is active, you'll see:
- `🔧 Using Mock Supabase - Running in local mode without Supabase connection`
- `⚠️ MOCK MODE ACTIVE` (in orange)

When real Supabase is connected, you'll see:
- `✅ Using Real Supabase`

## Troubleshooting

### Data Not Persisting
- Check if localStorage is enabled in your browser
- Clear browser cache and try again
- Check browser console for errors

### Can't Login
- In mock mode, any email/password should work
- Clear localStorage and try again
- Check browser console for errors

### Features Not Working
- Make sure you're running the latest version
- Check browser console for errors
- Try clearing localStorage and refreshing

## Next Steps

1. Test all features in mock mode
2. Customize the sample data
3. When ready, set up Supabase for production
4. Deploy to Vercel

For production setup, see [SETUP.md](SETUP.md) and [DEPLOYMENT.md](DEPLOYMENT.md).


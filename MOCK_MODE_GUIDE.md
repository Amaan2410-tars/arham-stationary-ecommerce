# Mock Mode Guide

## Overview

The application can run in **Mock Mode** without requiring a Supabase connection. This is perfect for:
- Local development
- Testing features
- Demo purposes
- Learning the codebase
- Offline development

## How It Works

### Automatic Detection

Mock mode is automatically enabled when:
1. `VITE_SUPABASE_URL` is not set in `.env.local`, OR
2. `VITE_SUPABASE_ANON_KEY` is not set in `.env.local`, OR
3. `VITE_USE_MOCK=true` is set in `.env.local`

### Data Storage

All data is stored in your browser's **localStorage** with the prefix `mock_`:
- `mock_products` - Product inventory
- `mock_orders` - Customer orders
- `mock_invoices` - Invoice records
- `mock_pos_sales` - POS sales
- `mock_users` - User accounts
- `mock_currentUser` - Current session

### Sample Data

When mock mode is first activated, 10 sample products are automatically loaded:
1. A4 Copy Paper - ₹250
2. Blue Ballpoint Pen - ₹10
3. Stapler - ₹150
4. Sticky Notes - ₹45
5. Plastic Folder - ₹35
6. Disposable Cups - ₹120
7. Paper Plates - ₹80
8. Notebook - ₹85
9. Marker Pen Set - ₹180
10. Disposable Gloves - ₹200

## Features in Mock Mode

### ✅ Fully Functional

All features work exactly as they would with real Supabase:

#### Customer Website
- Browse products with search and filtering
- Add items to shopping cart
- View product details
- Checkout with customer information
- Generate and download PDF invoices
- View contact information

#### Admin Dashboard
- Login with any email/password
- Dashboard with statistics
- Product management (add, edit, delete)
- Order management
- Invoice management
- POS billing system
- Sales reports
- CSV import/export

### ⚠️ Limitations

- **Browser Only**: Data is stored locally, not shared across devices
- **No Cloud Storage**: PDFs are generated but not uploaded to cloud
- **No Real Auth**: Authentication is simulated
- **Temporary**: Data is lost if you clear browser data
- **No Email**: Email functionality is not available

## Usage

### Starting Mock Mode

1. **Without .env.local file** (recommended for first-time users):
   ```bash
   npm install
   npm run dev
   ```
   The app will automatically detect missing Supabase credentials and use mock mode.

2. **With .env.local file** (to force mock mode):
   Create `.env.local`:
   ```env
   VITE_USE_MOCK=true
   ```
   Or simply don't include Supabase credentials.

### Admin Login

In mock mode, you can login with **any email and password**. Examples:
- Email: `admin@example.com`, Password: `password`
- Email: `test@test.com`, Password: `123456`
- Email: `admin`, Password: `admin`

The system will automatically create an admin user for you on first login.

### Resetting Data

To reset all mock data to default:

**Method 1: Browser Console**
```javascript
// Open browser console (F12) and run:
Object.keys(localStorage)
  .filter(key => key.startsWith('mock_'))
  .forEach(key => localStorage.removeItem(key))
location.reload()
```

**Method 2: Browser DevTools**
1. Open DevTools (F12)
2. Go to Application/Storage tab
3. Find Local Storage
4. Delete all keys starting with `mock_`
5. Refresh the page

## Switching to Real Supabase

When you're ready to use real Supabase:

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Run the SQL from `supabase/schema.sql`

2. **Create .env.local**
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
   Make sure `VITE_USE_MOCK` is not set or is `false`.

3. **Restart Server**
   ```bash
   npm run dev
   ```

4. **Verify**
   - Check browser console for "✅ Using Real Supabase"
   - Mock mode messages should be gone

## Console Messages

### Mock Mode Active
```
🔧 Using Mock Supabase - Running in local mode without Supabase connection
⚠️ MOCK MODE ACTIVE (in orange)
All data is stored in localStorage. No Supabase connection required.
```

### Real Supabase Connected
```
✅ Using Real Supabase
```

## Troubleshooting

### Data Not Persisting
- **Check localStorage**: Open DevTools > Application > Local Storage
- **Check quota**: localStorage has a 5-10MB limit
- **Clear and retry**: Clear localStorage and refresh

### Can't Login
- **Any credentials work**: In mock mode, any email/password should work
- **Clear storage**: Try clearing `mock_currentUser` from localStorage
- **Check console**: Look for error messages

### Features Not Working
- **Refresh page**: Sometimes a refresh helps
- **Clear cache**: Clear browser cache and localStorage
- **Check console**: Look for JavaScript errors
- **Verify mode**: Check if mock mode is actually active

### Performance Issues
- **Large datasets**: Mock mode can be slower with lots of data
- **Clear old data**: Remove unused data from localStorage
- **Browser limits**: localStorage has size limits

## Best Practices

1. **Development**: Use mock mode for feature development
2. **Testing**: Use mock mode for UI testing
3. **Demos**: Use mock mode for client demonstrations
4. **Production**: Always use real Supabase for production

## Migration from Mock to Real

When migrating from mock mode to real Supabase:

1. **Export mock data** (optional):
   - Use CSV export in admin dashboard
   - Save product data
   - Note any custom configurations

2. **Set up Supabase**:
   - Create project
   - Run schema SQL
   - Create storage buckets
   - Create admin user

3. **Import data** (if needed):
   - Use CSV import in admin dashboard
   - Manually add products if needed

4. **Test thoroughly**:
   - Verify all features work
   - Check data migration
   - Test authentication
   - Verify storage

## Support

For issues with mock mode:
- Check browser console for errors
- Verify localStorage is enabled
- Check browser compatibility
- Review [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md)

For production setup:
- See [SETUP.md](SETUP.md)
- See [DEPLOYMENT.md](DEPLOYMENT.md)


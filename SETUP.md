# Setup Instructions

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Wait for project initialization (takes 2-3 minutes)

2. **Set Up Database**
   - Go to **SQL Editor** in Supabase Dashboard
   - Copy and paste the entire contents of `supabase/schema.sql`
   - Click **Run** to execute the SQL
   - This will create all tables, policies, and sample data

3. **Configure Storage**
   - Go to **Storage** in Supabase Dashboard
   - Create a new bucket named `product-images` (public)
   - Create a new bucket named `invoices` (private)
   - Set appropriate policies:
     - `product-images`: Public read access
     - `invoices`: Authenticated read/write access

4. **Get API Credentials**
   - Go to **Settings > API**
   - Copy the **Project URL**
   - Copy the **anon/public key**

5. **Create Admin User**
   - Go to **Authentication > Users**
   - Click **Add User**
   - Enter email and password
   - This will be your admin login credentials

### 3. Configure Environment Variables

1. Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. Replace the placeholder values with your actual Supabase credentials

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Database Schema

The application uses the following tables:

- **products**: Stores product information
- **orders**: Stores customer orders
- **invoices**: Stores invoice records
- **pos_sales**: Stores POS sales records
- **users**: Stores user information (extends auth.users)

## Sample Data

The schema includes 10 sample products that will be automatically inserted when you run the SQL script.

## Testing

### Test Customer Website

1. Visit `http://localhost:3000`
2. Browse products
3. Add items to cart
4. Proceed to checkout
5. Fill in customer details
6. Complete order
7. Download invoice PDF

### Test Admin Dashboard

1. Visit `http://localhost:3000/admin/login`
2. Login with your admin credentials
3. Test all features:
   - Dashboard overview
   - Product management
   - Order management
   - Invoice management
   - POS billing
   - Reports

## Troubleshooting

### Issue: Cannot connect to Supabase

- Verify environment variables are set correctly
- Check that Supabase project is active
- Verify API credentials are correct

### Issue: Database tables not created

- Check SQL Editor for errors
- Verify you have the correct permissions
- Try running the SQL script again

### Issue: Cannot upload images

- Verify storage buckets are created
- Check bucket policies
- Verify file size limits

### Issue: Authentication not working

- Verify user is created in Supabase Auth
- Check RLS policies
- Verify email confirmation is not required (or confirm email)

### Issue: PDF generation not working

- Check browser console for errors
- Verify jsPDF is installed
- Check that browser supports PDF generation

## Next Steps

1. Customize the company information in:
   - `src/utils/invoiceGenerator.js`
   - `src/components/Footer.jsx`
   - `src/pages/Contact.jsx`

2. Upload product images to Supabase Storage
3. Add more products via admin dashboard
4. Customize the theme colors in `tailwind.config.js`
5. Deploy to production (see DEPLOYMENT.md)

## Support

For issues or questions, refer to:
- Supabase Documentation: https://supabase.com/docs
- React Documentation: https://react.dev
- Vite Documentation: https://vitejs.dev


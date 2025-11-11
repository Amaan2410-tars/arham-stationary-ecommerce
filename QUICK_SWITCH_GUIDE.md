# Quick Switch to Real Supabase

## 🚀 Quick Steps (5 minutes)

### 1. Create Supabase Project
- Go to [supabase.com](https://supabase.com)
- Click "New Project"
- Enter project name and password
- Wait 2-3 minutes for setup

### 2. Set Up Database
- Go to **SQL Editor** in Supabase
- Copy contents of `supabase/schema.sql`
- Paste and click **Run**
- Wait for "Success" message

### 3. Create Storage Buckets
- Go to **Storage** in Supabase
- Create bucket: `product-images` (✅ Public)
- Create bucket: `invoices` (❌ Private)

### 4. Get Credentials
- Go to **Settings > API**
- Copy **Project URL**
- Copy **anon public key**

### 5. Create Admin User
- Go to **Authentication > Users**
- Click **Add User**
- Enter email and password
- ✅ Check "Auto Confirm User"
- Click **Create User**

### 6. Create `.env.local` File

Create a file named `.env.local` in the project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace with your actual credentials from Step 4.

### 7. Restart Server

```bash
# Stop server (Ctrl+C)
# Then restart:
npm run dev
```

### 8. Verify

- Open browser console (F12)
- Should see: `✅ Using Real Supabase`
- Login at `/admin/login` with your admin credentials
- Test features

## ✅ Done!

Your app is now using real Supabase instead of mock mode.

## 🔍 Verification

Check these to confirm it's working:
- [ ] Console shows "✅ Using Real Supabase"
- [ ] Can login to admin dashboard
- [ ] Products are visible
- [ ] Data persists after refresh
- [ ] Can create orders

## 📚 Detailed Guide

For detailed instructions, see [SWITCH_TO_SUPABASE.md](SWITCH_TO_SUPABASE.md)

## 🆘 Troubleshooting

**Still seeing mock mode?**
- Check `.env.local` file exists
- Verify credentials are correct
- Restart the server
- Clear browser cache

**Can't connect?**
- Verify Project URL is correct
- Verify anon key is correct
- Check Supabase project is active

**Authentication issues?**
- Verify user exists in Supabase Auth
- Check email is confirmed
- Verify RLS policies are set

## 🔒 Security

- ⚠️ Never commit `.env.local` to git
- ⚠️ Keep credentials secure
- ⚠️ Use environment variables in production


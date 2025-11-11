-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address TEXT NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  items JSONB NOT NULL,
  payment_mode VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Invoices table
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  invoice_no VARCHAR(50) UNIQUE NOT NULL,
  pdf_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- POS Sales table
CREATE TABLE IF NOT EXISTS pos_sales (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name VARCHAR(255) DEFAULT 'Walk-in Customer',
  items JSONB NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  invoice_no VARCHAR(50) UNIQUE NOT NULL,
  pdf_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE pos_sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policies for products (public read, admin write)
CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (true);

CREATE POLICY "Products are insertable by authenticated users" ON products
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Products are updatable by authenticated users" ON products
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Products are deletable by authenticated users" ON products
  FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for orders (public insert, admin read)
CREATE POLICY "Orders are insertable by everyone" ON orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Orders are viewable by authenticated users" ON orders
  FOR SELECT USING (auth.role() = 'authenticated');

-- Policies for invoices (admin only)
CREATE POLICY "Invoices are viewable by authenticated users" ON invoices
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Invoices are insertable by authenticated users" ON invoices
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Policies for pos_sales (admin only)
CREATE POLICY "POS sales are viewable by authenticated users" ON pos_sales
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "POS sales are insertable by authenticated users" ON pos_sales
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Policies for users (admin only)
CREATE POLICY "Users are viewable by authenticated users" ON users
  FOR SELECT USING (auth.role() = 'authenticated');

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to update updated_at on products
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate invoice number
CREATE OR REPLACE FUNCTION generate_invoice_no()
RETURNS VARCHAR(50) AS $$
DECLARE
  invoice_no VARCHAR(50);
  date_part VARCHAR(10);
  seq_num INTEGER;
BEGIN
  date_part := TO_CHAR(NOW(), 'YYYYMMDD');
  
  SELECT COALESCE(MAX(CAST(SUBSTRING(invoice_no FROM '[0-9]+$') AS INTEGER)), 0) + 1
  INTO seq_num
  FROM invoices
  WHERE invoice_no LIKE 'INV-' || date_part || '%';
  
  invoice_no := 'INV-' || date_part || '-' || LPAD(seq_num::TEXT, 4, '0');
  RETURN invoice_no;
END;
$$ LANGUAGE plpgsql;

-- Insert sample products
INSERT INTO products (name, category, price, stock, description, image_url) VALUES
('A4 Copy Paper', 'Paper', 250.00, 100, 'High quality A4 size copy paper, 500 sheets per pack', 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400'),
('Blue Ballpoint Pen', 'Writing', 10.00, 500, 'Smooth writing blue ballpoint pen', 'https://images.unsplash.com/photo-1583484963886-cfe2bff2945f?w=400'),
('Stapler', 'Office Supplies', 150.00, 50, 'Heavy duty office stapler', 'https://images.unsplash.com/photo-1564422170193-4e0f7e19a3e8?w=400'),
('Sticky Notes', 'Office Supplies', 45.00, 200, 'Colorful sticky notes, 5 pads per pack', 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400'),
('Plastic Folder', 'Storage', 35.00, 150, 'Transparent plastic folder with pockets', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400'),
('Disposable Cups', 'Disposables', 120.00, 300, 'Pack of 100 disposable paper cups', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'),
('Paper Plates', 'Disposables', 80.00, 250, 'Eco-friendly paper plates, 50 per pack', 'https://images.unsplash.com/photo-1589620580407-16e9c80a4c0c?w=400'),
('Notebook', 'Paper', 85.00, 180, 'Spiral bound notebook, 200 pages', 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400'),
('Marker Pen Set', 'Writing', 180.00, 75, 'Set of 12 colorful marker pens', 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400'),
('Disposable Gloves', 'Disposables', 200.00, 120, 'Box of 100 disposable latex-free gloves', 'https://images.unsplash.com/photo-1584622784357-9153926c5a87?w=400')
ON CONFLICT DO NOTHING;


/*
  # Nolani Gems Database Schema

  ## Overview
  Complete database schema for luxury gemstone eCommerce platform with authentication,
  inventory management, orders, and content management.

  ## New Tables

  ### 1. profiles
  User profiles extending Supabase auth.users
  - `id` (uuid, references auth.users)
  - `email` (text)
  - `full_name` (text)
  - `phone` (text)
  - `country` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. gemstones
  Main product catalog for gemstones
  - `id` (uuid, primary key)
  - `name` (text) - e.g., "Premium Tsavorite"
  - `gemstone_type` (text) - Tsavorite, Ruby, Tanzanite, etc.
  - `description` (text) - Full story and details
  - `origin` (text) - e.g., "Taita-Taveta, Kenya"
  - `carat_weight` (decimal)
  - `cut` (text) - Round, Oval, Cushion, etc.
  - `clarity` (text) - VVS, VS, SI, etc.
  - `color_grade` (text)
  - `price_usd` (decimal)
  - `price_kes` (decimal)
  - `stock_quantity` (integer)
  - `images` (jsonb) - Array of image URLs
  - `certificate_url` (text)
  - `is_featured` (boolean)
  - `is_available` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 3. orders
  Customer orders
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `order_number` (text, unique)
  - `status` (text) - pending, confirmed, shipped, delivered, cancelled
  - `total_usd` (decimal)
  - `total_kes` (decimal)
  - `currency` (text) - USD or KES
  - `payment_method` (text) - stripe, flutterwave, mpesa
  - `payment_status` (text) - pending, completed, failed
  - `shipping_address` (jsonb)
  - `notes` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 4. order_items
  Line items for orders
  - `id` (uuid, primary key)
  - `order_id` (uuid, references orders)
  - `gemstone_id` (uuid, references gemstones)
  - `quantity` (integer)
  - `price_at_purchase` (decimal)
  - `currency` (text)

  ### 5. journal_posts
  Blog/editorial content
  - `id` (uuid, primary key)
  - `title` (text)
  - `slug` (text, unique)
  - `content` (text)
  - `excerpt` (text)
  - `cover_image` (text)
  - `author` (text)
  - `is_published` (boolean)
  - `published_at` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 6. inquiries
  Customer inquiries and contact form submissions
  - `id` (uuid, primary key)
  - `name` (text)
  - `email` (text)
  - `phone` (text)
  - `message` (text)
  - `gemstone_id` (uuid, references gemstones, nullable)
  - `status` (text) - new, contacted, closed
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Policies for authenticated users to manage their own data
  - Public read access for gemstones and journal posts
  - Admin-only write access for gemstones and journal posts
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  phone text,
  country text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create gemstones table
CREATE TABLE IF NOT EXISTS gemstones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  gemstone_type text NOT NULL,
  description text,
  origin text,
  carat_weight decimal(10,2),
  cut text,
  clarity text,
  color_grade text,
  price_usd decimal(10,2) NOT NULL,
  price_kes decimal(10,2),
  stock_quantity integer DEFAULT 1,
  images jsonb DEFAULT '[]'::jsonb,
  certificate_url text,
  is_featured boolean DEFAULT false,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE gemstones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view available gemstones"
  ON gemstones FOR SELECT
  USING (is_available = true);

CREATE POLICY "Authenticated users can view all gemstones"
  ON gemstones FOR SELECT
  TO authenticated
  USING (true);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  order_number text UNIQUE NOT NULL,
  status text DEFAULT 'pending',
  total_usd decimal(10,2),
  total_kes decimal(10,2),
  currency text DEFAULT 'USD',
  payment_method text,
  payment_status text DEFAULT 'pending',
  shipping_address jsonb,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  gemstone_id uuid REFERENCES gemstones(id) ON DELETE SET NULL,
  quantity integer DEFAULT 1,
  price_at_purchase decimal(10,2) NOT NULL,
  currency text DEFAULT 'USD'
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create order items for own orders"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Create journal_posts table
CREATE TABLE IF NOT EXISTS journal_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text,
  excerpt text,
  cover_image text,
  author text DEFAULT 'Nolani Gems',
  is_published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE journal_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published posts"
  ON journal_posts FOR SELECT
  USING (is_published = true);

-- Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  gemstone_id uuid REFERENCES gemstones(id) ON DELETE SET NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit inquiries"
  ON inquiries FOR INSERT
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_gemstones_type ON gemstones(gemstone_type);
CREATE INDEX IF NOT EXISTS idx_gemstones_featured ON gemstones(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_journal_slug ON journal_posts(slug);
CREATE INDEX IF NOT EXISTS idx_journal_published ON journal_posts(is_published, published_at);

-- Insert sample gemstones
INSERT INTO gemstones (name, gemstone_type, description, origin, carat_weight, cut, clarity, color_grade, price_usd, price_kes, stock_quantity, is_featured, images) VALUES
('Tsavo Emerald Tsavorite', 'Tsavorite', 'A breathtaking Tsavorite garnet from the heart of Tsavo, Kenya. This exceptional stone captures the essence of East Africa''s legendary green valleys with its vivid emerald hue and remarkable brilliance.', 'Taita-Taveta, Kenya', 3.45, 'Oval', 'VVS1', 'Vivid Green', 8500.00, 1105000.00, 1, true, '["https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg"]'),
('Kilimanjaro Ruby', 'Ruby', 'A magnificent Tanzanian ruby with deep crimson tones reminiscent of African sunsets. Sourced ethically from the foothills of Mount Kilimanjaro, this stone embodies passion and prestige.', 'Longido, Tanzania', 2.80, 'Cushion', 'VS1', 'Pigeon Blood Red', 12000.00, 1560000.00, 1, true, '["https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg"]'),
('Merelani Tanzanite', 'Tanzanite', 'An exquisite Tanzanite from the only place on Earth where it is found - the Merelani Hills of Tanzania. Its signature blue-violet pleochroism makes it one of the world''s most coveted gemstones.', 'Merelani, Tanzania', 5.20, 'Emerald Cut', 'VVS2', 'Royal Blue', 6500.00, 845000.00, 1, true, '["https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg"]'),
('Safari Green Tsavorite', 'Tsavorite', 'A stunning smaller Tsavorite perfect for bespoke jewelry. Its vibrant green reflects the lush landscapes of the Kenyan wilderness.', 'Voi, Kenya', 1.85, 'Round Brilliant', 'VS2', 'Forest Green', 4200.00, 546000.00, 2, false, '["https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg"]'),
('Savannah Sunset Spessartite', 'Spessartite', 'A rare orange-red spessartite garnet that glows like the African sunset. This unique gemstone showcases the continent''s geological diversity.', 'Loliondo, Tanzania', 2.10, 'Round', 'VS1', 'Mandarin Orange', 3800.00, 494000.00, 1, false, '["https://images.pexels.com/photos/3735219/pexels-photo-3735219.jpeg"]');

-- Insert sample journal posts
INSERT INTO journal_posts (title, slug, content, excerpt, cover_image, is_published, published_at) VALUES
('The Story of Tsavorite: Kenya''s Green Treasure', 'story-of-tsavorite', 'Discovered in 1967 in the Tsavo region of Kenya, Tsavorite garnet has become one of the most prized gemstones in the world. Named after Tsavo National Park by Tiffany & Co., this brilliant green gem rivals emerald in beauty but surpasses it in durability and brilliance...', 'Discover the fascinating history of Tsavorite, Kenya''s legendary green gemstone that rivals emerald in beauty.', 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg', true, now()),
('From Earth to Elegance: The Journey of a Gemstone', 'earth-to-elegance', 'Every gemstone at Nolani Gems tells a story that begins deep within the African earth. Our commitment to ethical sourcing means working directly with local miners, ensuring fair compensation and sustainable practices...', 'Follow the remarkable journey of our gemstones from the mines of East Africa to your collection.', 'https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg', true, now()),
('How to Identify a Fine Gemstone', 'identify-fine-gemstone', 'Understanding gemstone quality requires knowledge of the four Cs: Carat, Cut, Clarity, and Color. At Nolani Gems, we go beyond these basics to ensure every stone meets the highest standards of luxury...', 'Learn the essential criteria for evaluating gemstone quality from our expert gemologists.', 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg', true, now());

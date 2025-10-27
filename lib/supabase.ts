import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Gemstone = {
  id: string;
  name: string;
  gemstone_type: string;
  description: string | null;
  origin: string | null;
  carat_weight: number | null;
  cut: string | null;
  clarity: string | null;
  color_grade: string | null;
  price_usd: number;
  price_kes: number | null;
  stock_quantity: number;
  images: string[];
  certificate_url: string | null;
  is_featured: boolean;
  is_available: boolean;
  created_at: string;
  updated_at: string;
};

export type JournalPost = {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  excerpt: string | null;
  cover_image: string | null;
  author: string;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  country: string | null;
  created_at: string;
  updated_at: string;
};

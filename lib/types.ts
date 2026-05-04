export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  role: "customer" | "merchant" | "admin";
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name_ar: string;
  name_fr: string;
  name_en: string;
  slug: string;
  image_url: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name_ar: string;
  name_fr: string;
  name_en: string;
  description_ar: string | null;
  description_fr: string | null;
  description_en: string | null;
  price: number;
  original_price: number | null;
  category_id: string | null;
  images: string[];
  stock: number;
  is_featured: boolean;
  is_active: boolean;
  merchant_id: string;
  rating: number;
  reviews_count: number;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id: string | null;
  merchant_id: string | null;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  total_amount: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_city: string;
  payment_method: "cod" | "whatsapp";
  notes: string | null;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  quantity: number;
  price: number;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  customer_id: string | null;
  rating: number;
  comment: string | null;
  created_at: string;
  profile?: Profile;
}

export interface StoreSettings {
  id: string;
  merchant_id: string;
  store_name_ar: string | null;
  store_name_fr: string | null;
  store_name_en: string | null;
  whatsapp_number: string;
  banner_image: string | null;
  logo_url: string | null;
  created_at: string;
  updated_at: string;
}

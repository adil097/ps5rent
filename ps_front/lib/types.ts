export interface Product {
  id: number;
  slug: string;
  title: string;
  category?: string;
  daily_price: number;
  deposit: number;
  currency?: string;
  images: string[];
  available_count: number;
}

export interface ProductsResponse {
  results: Product[];
  count: number;
  next?: string | null;
  previous?: string | null;
}

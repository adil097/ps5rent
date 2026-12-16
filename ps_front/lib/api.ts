import { Product, ProductsResponse } from './types';

// Mock data
const mockProducts: Product[] = [
  {
    id: 1,
    slug: 'ps5',
    title: 'PlayStation 5',
    category: 'Console',
    daily_price: 8000,
    deposit: 200000,
    currency: 'KZT',
    images: ['/placeholder-ps5.jpg'],
    available_count: 5,
  },
  {
    id: 2,
    slug: 'ps5-pro',
    title: 'PlayStation 5 Pro',
    category: 'Console',
    daily_price: 12000,
    deposit: 250000,
    currency: 'KZT',
    images: ['/placeholder-ps5-pro.jpg'],
    available_count: 2,
  },
  {
    id: 3,
    slug: 'gaming-pc-rtx-5070',
    title: 'Gaming PC RTX 5070',
    category: 'PC',
    daily_price: 15000,
    deposit: 500000,
    currency: 'KZT',
    images: ['/placeholder-pc-5070.jpg'],
    available_count: 3,
  },
  {
    id: 4,
    slug: 'gaming-pc-rtx-5080',
    title: 'Gaming PC RTX 5080',
    category: 'PC',
    daily_price: 20000,
    deposit: 600000,
    currency: 'KZT',
    images: ['/placeholder-pc-5080.jpg'],
    available_count: 1,
  },
];

// Helper utilities
function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function inferCategory(name?: string) {
  if (!name) return 'Misc';
  const n = name.toLowerCase();
  if (n.includes('playstation') || n.includes('ps5') || n.includes('ps')) return 'Console';
  if (n.includes('pc') || n.includes('rtx')) return 'PC';
  return 'Misc';
}

// Mock API functions
export const api = {
  async getProducts(address?: string, page: number = 1): Promise<ProductsResponse> {
    const base = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';
    const url = new URL(`${base}/all`);
    if (address) url.searchParams.set('address', address);
    if (page > 1) url.searchParams.set('page', String(page));

    try {
      const res = await fetch(url.toString());
      if (!res.ok) {
        throw new Error(`Failed to fetch products: ${res.status}`);
      }

      const data = await res.json();
      
      // Handle paginated response
      if (data.results && Array.isArray(data.results)) {
        const products: Product[] = data.results.map((item: any) => ({
          id: Number(item.id),
          slug: slugify(item.name || String(item.id)),
          title: item.name || '',
          category: inferCategory(item.name),
          daily_price: Math.round(Number(item.price || 0)),
          deposit: item.deposit ? Number(item.deposit) : 0,
          currency: item.currency || 'KZT',
          images: item.image_url ? [item.image_url] : ['/placeholder-ps5.jpg'],
          available_count: item.available_count ? Number(item.available_count) : 1,
        }));

        return {
          results: products,
          count: data.count || products.length,
          next: data.next || null,
          previous: data.previous || null,
        };
      }

      // Fallback for non-paginated array response
      const items = Array.isArray(data) ? data : [];
      const products: Product[] = items.map((item: any) => ({
        id: Number(item.id),
        slug: slugify(item.name || String(item.id)),
        title: item.name || '',
        category: inferCategory(item.name),
        daily_price: Math.round(Number(item.price || 0)),
        deposit: item.deposit ? Number(item.deposit) : 0,
        currency: item.currency || 'KZT',
        images: item.image_url ? [item.image_url] : ['/placeholder-ps5.jpg'],
        available_count: item.available_count ? Number(item.available_count) : 1,
      }));

      return {
        results: products,
        count: products.length,
        next: null,
        previous: null,
      };
    } catch (err) {
      // Fallback to mock data on error
      console.error('api.getProducts error', err);
      return {
        results: mockProducts,
        count: mockProducts.length,
        next: null,
        previous: null,
      };
    }
  },

  async getProduct(slug: string): Promise<Product | null> {
    // Try to fetch by listing and match by slug, fallback to mock
    try {
      const resp = await this.getProducts();
      const product = resp.results.find((p: Product) => p.slug === slug);
      return product || null;
    } catch (err) {
      console.error('api.getProduct error', err);
      const product = mockProducts.find((p) => p.slug === slug);
      return product || null;
    }
  },
};


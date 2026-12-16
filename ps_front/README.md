# UideGaming - Rental Website Prototype

A modern rental website prototype built with Next.js, featuring multi-language support and a clean, responsive UI.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **State Management**: Zustand, React Query (TanStack Query)
- **i18n**: next-intl with EN/RU/KZ locales
- **Backend**: Mock API (structured for Django REST Framework integration)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── [locale]/          # Locale-specific routes
│   │   ├── layout.tsx     # Locale layout with Header
│   │   ├── page.tsx       # Home page
│   │   └── product/       # Product detail pages
│   ├── layout.tsx         # Root layout
│   ├── providers.tsx      # React Query provider
│   └── globals.css        # Global styles
├── components/
│   ├── Header.tsx         # Top navigation header
│   ├── Hero.tsx           # Hero section with background
│   ├── AddressBar.tsx     # Address input with map button
│   ├── MapModal.tsx       # Map selection modal
│   ├── ProductGrid.tsx    # Product listing grid
│   ├── ProductCard.tsx    # Individual product card
│   └── LanguageSwitcher.tsx # Language selector
├── lib/
│   ├── api.ts             # Mock API functions
│   ├── types.ts           # TypeScript types
│   ├── store.ts           # Zustand store
│   └── utils.ts           # Utility functions
├── messages/              # Translation files
│   ├── en.json
│   ├── ru.json
│   └── kz.json
└── i18n/
    ├── routing.ts         # i18n routing config
    └── request.ts         # i18n request config
```

## Internationalization (i18n)

### How it Works

This project uses `next-intl` for internationalization. The setup follows these principles:

1. **Routing**: All routes are prefixed with locale (`/en`, `/ru`, `/kz`)
2. **Translation Files**: Located in `/messages` directory as JSON files
3. **Usage**: Use `useTranslations()` hook in client components or `getTranslations()` in server components

### Adding Translations

1. Add keys to all three locale files: `messages/en.json`, `messages/ru.json`, `messages/kz.json`
2. Use nested keys for organization (e.g., `nav.home`, `products.availableToday`)
3. Access translations in components:

```tsx
// Client component
import { useTranslations } from 'next-intl';
const t = useTranslations();
const title = t('hero.title');

// Server component
import { getTranslations } from 'next-intl/server';
const t = await getTranslations();
const title = t('hero.title');
```

### Language Switcher

The language switcher is integrated in the Header component. It automatically updates the URL and maintains the current route when switching languages.

### Locale-Aware Formatting

Currency and number formatting use the browser's `Intl` API with the current locale:

```tsx
import { formatCurrency } from '@/lib/utils';
formatCurrency(8000, 'KZT', locale); // Formats based on locale
```

## Backend Integration (Django REST Framework)

### Current State

The project uses mock API responses in `lib/api.ts`. The API structure is designed to match Django REST Framework's response format.

### Connecting to Real DRF Endpoints

1. **Update API Base URL**: Add environment variable for API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

2. **Replace Mock Functions**: In `lib/api.ts`, replace mock functions with real fetch calls:

```typescript
export const api = {
  async getProducts(address?: string): Promise<ProductsResponse> {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/products/`);
    if (address) {
      url.searchParams.set('address', address);
    }
    
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return response.json();
  },
  
  async getProduct(slug: string): Promise<Product | null> {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${slug}/`
    );
    if (!response.ok) {
      return null;
    }
    return response.json();
  },
};
```

3. **API Response Structure**: The types in `lib/types.ts` match DRF's default pagination format:
   ```typescript
   {
     results: Product[],
     count: number,
     next: string | null,
     previous: string | null
   }
   ```

4. **Authentication**: When implementing real auth:
   - Store tokens in Zustand store or cookies
   - Add Authorization headers to API calls
   - Update `useAppStore` to manage auth state

### Expected DRF Endpoints

- `GET /api/products/` - List products (supports `?address=` query param)
- `GET /api/products/{slug}/` - Product detail
- `POST /api/auth/login/` - Authentication (future)
- `GET /api/user/orders/` - User orders (future)

## State Management

### Zustand Store

The app uses Zustand for global state (`lib/store.ts`):
- `address`: Selected delivery address
- `isAuthenticated`: User authentication status

### React Query

React Query handles server state:
- Automatic caching and refetching
- Loading and error states
- Query invalidation when address changes

## Features

- ✅ Multi-language support (EN/RU/KZ)
- ✅ Responsive design (mobile-first)
- ✅ Product listing with availability badges
- ✅ Address selection with map modal placeholder
- ✅ User authentication UI (stub)
- ✅ Shopping cart UI (stub)
- ✅ Product detail pages
- ✅ Locale-aware currency formatting

## Future Enhancements

- Real map integration (Google Maps / Yandex Maps)
- Authentication flow
- Shopping cart functionality
- Order management
- Payment integration
- Multi-vendor support (hidden from customers)

## Notes

- All text content is translatable via i18n files
- Components are designed to be reusable for React Native (no web-only hacks)
- API types are structured to match DRF responses
- The UI treats the backend as a single platform (vendors are hidden from customers)


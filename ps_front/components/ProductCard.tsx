'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import { Product, Locale } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  locale: Locale;
}

export function ProductCard({ product, locale }: ProductCardProps) {
  const t = useTranslations();
  const router = useRouter();

  const getAvailabilityBadge = () => {
    if (product.available_count === 0) {
      return {
        text: t('products.outOfStock'),
        className: 'bg-red-100 text-red-800',
      };
    }
    if (product.available_count <= 2) {
      return {
        text: t('products.fewLeft'),
        className: 'bg-yellow-100 text-yellow-800',
      };
    }
    return {
      text: t('products.inStock'),
      className: 'bg-green-100 text-green-800',
    };
  };

  const badge = getAvailabilityBadge();

  const handleClick = () => {
    router.push(`/product/${product.slug}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
      {/* Image */}
      <div
        className="w-full h-48 bg-gray-200 relative"
        onClick={handleClick}
      >
        <div className="absolute top-2 right-2">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${badge.className}`}
          >
            {badge.text}
          </span>
        </div>
        {/* Placeholder for image */}
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <svg
            className="w-16 h-16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3
          className="text-lg font-semibold text-gray-900 mb-2"
          onClick={handleClick}
        >
          {product.title}
        </h3>

        <div className="mb-4 space-y-1">
          <p className="text-xl font-bold text-gray-900">
            {formatCurrency(product.daily_price, product.currency, locale)}
            <span className="text-sm font-normal text-gray-600 ml-1">
              {t('products.perDay')}
            </span>
          </p>
          <p className="text-sm text-gray-600">
            {t('products.deposit')}:{' '}
            {formatCurrency(product.deposit, product.currency, locale)}
          </p>
        </div>

        <button
          onClick={handleClick}
          className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          {t('products.view')}
        </button>
      </div>
    </div>
  );
}


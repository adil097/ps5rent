import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

interface ProductPageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug, locale } = await params;
  const product = await api.getProduct(slug);
  const t = await getTranslations();

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          {t('product.back')}
        </Link>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>
          <p className="text-2xl text-gray-600 mb-8">
            {t('product.details')}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">Product Image</span>
              </div>
            </div>

            <div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">{t('products.perDay')}</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {formatCurrency(product.daily_price, product.currency, locale)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">{t('products.deposit')}</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {formatCurrency(product.deposit, product.currency, locale)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="text-lg text-gray-900">{product.category}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Availability</p>
                  <p className="text-lg text-gray-900">
                    {product.available_count} {t('products.inStock')}
                  </p>
                </div>

                <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg">
                  {t('products.rent')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


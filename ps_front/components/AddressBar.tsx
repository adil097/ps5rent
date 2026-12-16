'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { MapModal } from './MapModal';

export function AddressBar() {
  const t = useTranslations();
  const { address, setAddress } = useAppStore();
  const [isMapOpen, setIsMapOpen] = useState(false);

  const handleMapClick = () => {
    setIsMapOpen(true);
  };

  const handleAddressConfirm = (addressValue: string) => {
    setAddress({ value: addressValue });
    setIsMapOpen(false);
  };

  return (
    <>
      <div className="bg-white rounded-full shadow-xl p-2 flex items-center">
        <input
          type="text"
          value={address?.value || ''}
          onChange={(e) => setAddress({ value: e.target.value })}
          placeholder={t('hero.addressPlaceholder')}
          className="flex-1 px-6 py-4 text-lg border-none outline-none rounded-full"
        />
        <button
          onClick={handleMapClick}
          className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors flex items-center justify-center"
          aria-label={t('hero.selectLocation')}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>
      </div>

      {isMapOpen && (
        <MapModal
          onClose={() => setIsMapOpen(false)}
          onConfirm={handleAddressConfirm}
        />
      )}
    </>
  );
}


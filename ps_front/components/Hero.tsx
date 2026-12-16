'use client';

import { useTranslations } from 'next-intl';
import { AddressBar } from './AddressBar';

export function Hero() {
  const t = useTranslations();

  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/greetings.png')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 drop-shadow-md">
            {t('hero.subtitle')}
          </p>
        </div>

        {/* Address Bar */}
        <div className="w-full max-w-3xl mx-auto mt-8">
          <AddressBar />
        </div>
      </div>
    </section>
  );
}


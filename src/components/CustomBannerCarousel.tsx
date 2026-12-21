import React, { useState, useEffect } from 'react';
import type { PromoBannerItem } from './ImageBannerManager';

interface CustomBannerCarouselProps {
  banners: PromoBannerItem[];
}

export const CustomBannerCarousel: React.FC<CustomBannerCarouselProps> = ({ banners }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!banners || banners.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [banners]);

  if (!banners || banners.length === 0) return null;

  const current = banners[currentIndex] || banners[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="relative rounded-3xl overflow-hidden shadow-md bg-gradient-to-r from-[#E8F7FF] via-[#FFF9F5] to-[#E6FFF7] border-4 border-white">
        {/* Banner Image Container */}
        <div className="relative aspect-[16/7] sm:aspect-[21/8] md:aspect-[3/1] w-full overflow-hidden flex items-center justify-center bg-gray-50">
          <img
            key={current.id}
            src={current.imageUrl}
            alt={current.title || 'Banner Promocional Thalita Studio Criativo'}
            className="w-full h-full object-cover transition-opacity duration-700 ease-in-out"
          />

          {/* Optional Overlay Text Badge if title provided */}
          {(current.title || current.subtitle) && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-8 text-white">
              {current.title && (
                <h2 className="font-['Fredoka'] font-bold text-lg sm:text-2xl md:text-3xl drop-shadow-md">
                  {current.title}
                </h2>
              )}
              {current.subtitle && (
                <p className="text-xs sm:text-sm text-white/90 font-medium mt-1 drop-shadow-sm max-w-xl">
                  {current.subtitle}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Navigation Arrows */}
        {banners.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#3E2F26] shadow-md flex items-center justify-center transition-all text-sm font-bold z-10"
              aria-label="Banner anterior"
            >
              ❮
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#3E2F26] shadow-md flex items-center justify-center transition-all text-sm font-bold z-10"
              aria-label="Próximo banner"
            >
              ❯
            </button>
          </>
        )}

        {/* Indicators */}
        {banners.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/30 backdrop-blur-xs px-3 py-1.5 rounded-full">
            {banners.map((b, idx) => (
              <button
                type="button"
                key={b.id}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all rounded-full ${
                  currentIndex === idx ? 'w-6 h-2 bg-[#FF85B3]' : 'w-2 h-2 bg-white/70'
                }`}
                aria-label={`Ir para banner ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

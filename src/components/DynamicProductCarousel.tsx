import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, ShoppingBag, Sparkles } from 'lucide-react';
import type { Product } from '../types.ts';
import {
  buildSingleProductWhatsAppUrl,
  formatBRL,
  getPixPrice,
} from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface DynamicProductCarouselProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function DynamicProductCarousel({
  products,
  onAddToCart,
  onViewDetails,
}: DynamicProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Usamos até 8 produtos reais do catálogo para os slides
  const slides = products.slice(0, 8);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const current = slides[currentIndex];
  const pixPrice = getPixPrice(current.price);
  const whatsappUrl = buildSingleProductWhatsAppUrl(current);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      aria-label="Destaques do Catálogo"
      className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E8F7FF] via-[#FFF9F5] to-[#E6FFF7] border-2 border-[#FFB36B]/30 p-4 sm:p-8 shadow-[0_6px_24px_rgba(0,180,216,0.08)]">
        {/* Setas de navegação discretas */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Slide anterior"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 border border-[#FF85B3]/30 text-[#3E2F26] flex items-center justify-center hover:bg-white hover:text-[#FF6B9D] shadow-2xs cursor-pointer transition-transform hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Próximo slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 border border-[#FF85B3]/30 text-[#3E2F26] flex items-center justify-center hover:bg-white hover:text-[#FF6B9D] shadow-2xs cursor-pointer transition-transform hover:scale-105"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Conteúdo do Slide Atual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-center px-6 sm:px-10">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-2.5 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FF85B3]/35 text-[#FF6B9D] font-['Fredoka'] text-xs font-bold w-fit shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Destaque do Ateliê • {current.category}</span>
            </div>

            <h2 className="font-['Fredoka'] text-xl sm:text-3xl lg:text-[36px] font-bold text-[#3E2F26] leading-tight line-clamp-2">
              {current.name}
            </h2>

            <p className="text-xs sm:text-sm text-[#4A4E69] leading-relaxed line-clamp-2 font-['Nunito']">
              {current.description}
            </p>

            <div className="pt-1 flex items-baseline gap-2 flex-wrap">
              <span className="font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#FF6B9D] tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="font-['Fredoka'] text-xs font-bold text-[#00B4D8]">
                no Pix à vista (5% OFF)
              </span>
              <span className="text-xs text-[#7A685D] tabular-nums font-['Nunito'] block w-full">
                Valor integral: <strong className="text-[#3E2F26]">{formatBRL(current.price)}</strong>
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              {/* Botão WhatsApp Verde Oficial #25D366 */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] hover:scale-102"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>💬 Quero Este Material</span>
              </a>

              <button
                type="button"
                onClick={() => onViewDetails(current)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2.5 rounded-full bg-white border border-[#FF85B3]/30 text-[#3E2F26] text-xs sm:text-sm font-['Fredoka'] font-semibold hover:border-[#FF6B9D] hover:text-[#FF6B9D] transition-all cursor-pointer shadow-2xs"
              >
                <ShoppingBag className="w-4 h-4 text-[#FF6B9D]" />
                <span>Ver Detalhes</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <button
              type="button"
              onClick={() => onViewDetails(current)}
              className="w-48 h-48 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-4 border-white bg-white shadow-[0_8px_24px_rgba(0,180,216,0.15)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF85B3] group"
            >
              <ProductVisual
                name={current.name}
                category={current.category}
                imageUrl={current.imageUrl}
                illustrationKey={current.illustrationKey}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          </div>
        </div>

        {/* Bolinhas indicadoras embaixo */}
        <div className="flex items-center justify-center gap-1.5 mt-4 sm:mt-6">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir para slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'w-6 bg-[#FF6B9D]'
                  : 'w-2 bg-[#FFB36B]/40 hover:bg-[#FFB36B]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

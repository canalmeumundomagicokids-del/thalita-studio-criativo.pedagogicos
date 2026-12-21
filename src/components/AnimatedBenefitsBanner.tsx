import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, MessageCircle, Truck } from 'lucide-react';
import { WHATSAPP_QUOTE_URL } from '../utils/pricing.ts';

interface BenefitSlide {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  gradient: string;
  borderColor: string;
  buttonText: string;
  buttonUrl: string;
}

const BENEFIT_SLIDES: BenefitSlide[] = [
  {
    id: 1,
    title: '🚚 ENTREGAMOS PARA TODO O BRASIL',
    description: 'Frete Grátis acima de R$ 100,00 para todo o país • Opção de entrega rápida via Uber Moto em São Paulo (SP)!',
    icon: Truck,
    badge: 'Frete & Entrega Rápida',
    gradient: 'from-[#E8F7FF] via-[#FFF9F5] to-[#E6FFF7]',
    borderColor: 'border-[#80D4FF]/40',
    buttonText: '📦 Calcular Envio no WhatsApp',
    buttonUrl: WHATSAPP_QUOTE_URL,
  },
  {
    id: 2,
    title: '💬 ATENDIMENTO 100% PERSONALIZADO',
    description: 'Personalizamos cada recurso com o nome da criança e adaptamos as atividades de acordo com a necessidade de cada pequeno!',
    icon: MessageCircle,
    badge: 'Exclusivo para Cada Criança',
    gradient: 'from-[#FFF0F6] via-[#FFF9F5] to-[#F0FAFF]',
    borderColor: 'border-[#FF85B3]/40',
    buttonText: '💬 Falar com a Thalita',
    buttonUrl: WHATSAPP_QUOTE_URL,
  },
  {
    id: 3,
    title: '✨ PLASTIFICADO, ENCADERNADO OU EM PDF',
    description: 'Materiais físicos plastificados em Polaseal de alta resistência com cantos arredondados e velcro, ou opção de apostilas digitais em PDF!',
    icon: FileText,
    badge: 'Qualidade Profissional',
    gradient: 'from-[#FFFDEB] via-[#FFF9F5] to-[#F0FCF9]',
    borderColor: 'border-[#FFE066]/60',
    buttonText: '📚 Ver Todos os Materiais',
    buttonUrl: WHATSAPP_QUOTE_URL,
  },
];

export function AnimatedBenefitsBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BENEFIT_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, []);

  const slide = BENEFIT_SLIDES[currentIndex];
  const Icon = slide.icon;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + BENEFIT_SLIDES.length) % BENEFIT_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % BENEFIT_SLIDES.length);
  };

  return (
    <section
      aria-label="Benefícios e Vantagens"
      className="max-w-7xl mx-auto px-3 sm:px-6 py-4"
    >
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${slide.gradient} border-2 ${slide.borderColor} p-4 sm:p-7 shadow-[0_4px_16px_rgba(255,133,179,0.06)] transition-all duration-500`}>
        {/* Setas de navegação */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Slide anterior"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 border border-[#FF85B3]/30 text-[#3E2F26] flex items-center justify-center hover:bg-white cursor-pointer shadow-2xs"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Próximo slide"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 border border-[#FF85B3]/30 text-[#3E2F26] flex items-center justify-center hover:bg-white cursor-pointer shadow-2xs"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-4 px-6 sm:px-8">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#FF85B3]/30 flex items-center justify-center text-[#FF6B9D] shrink-0 shadow-xs">
            <Icon className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2.2]" />
          </div>

          <div className="flex-1 min-w-0 space-y-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-['Fredoka'] font-bold uppercase tracking-wider bg-white/90 text-[#FF6B9D] border border-[#FF85B3]/30">
              {slide.badge}
            </span>
            <h2 className="font-['Fredoka'] text-sm sm:text-lg font-bold text-[#3E2F26] leading-snug truncate sm:whitespace-normal">
              {slide.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4E69] leading-relaxed line-clamp-2 font-['Nunito']">
              {slide.description}
            </p>
          </div>
        </div>

        {/* Bolinhas indicadoras embaixo */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {BENEFIT_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir para benefício ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'w-5 bg-[#FF6B9D]'
                  : 'w-1.5 bg-[#FFB36B]/40 hover:bg-[#FFB36B]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

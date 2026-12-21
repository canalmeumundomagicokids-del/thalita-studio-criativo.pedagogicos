interface HeroBannerProps {
  onExploreCatalog?: () => void;
  founderPhoto?: string | null;
  institutionalBanner?: string | null;
}

export function HeroBanner({
  founderPhoto,
  institutionalBanner,
}: HeroBannerProps) {
  if (institutionalBanner) {
    return (
      <section
        id="quem-somos"
        aria-label="Banner Institucional Mãe Atípica e Empreendedora"
        className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 sm:pt-5 pb-1 sm:pb-2"
      >
        <div className="w-full rounded-2xl bg-white border-2 border-[#FF85B3]/25 p-1 sm:p-2 shadow-[0_4px_16px_rgba(255,133,179,0.08)]">
          <img
            src={institutionalBanner}
            alt="Thalita Studio Criativo • Mãe Atípica & Empreendedora"
            className="w-full h-auto object-contain rounded-2xl block"
          />
        </div>
      </section>
    );
  }

  return (
    <section
      id="quem-somos"
      aria-label="Apresentação Mãe Atípica e Empreendedora"
      className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 sm:pt-5 pb-1 sm:pb-2"
    >
      <div className="rounded-2xl bg-gradient-to-br from-[#E8F7FF] via-[#FFF9F5] to-[#E6FFF7] border-2 border-[#FF85B3]/25 p-4 sm:p-6 shadow-[0_4px_16px_rgba(0,180,216,0.08)] flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        {founderPhoto && (
          <div className="p-1.5 rounded-[22px] bg-gradient-to-tr from-[#FFE066] via-[#FF85B3] to-[#80D4FF] shrink-0 shadow-xs">
            <img
              src={founderPhoto}
              alt="Thalita - Mãe atípica e empreendedora"
              className="w-32 h-32 sm:w-40 sm:h-40 aspect-square rounded-[16px] object-cover object-top block bg-white"
            />
          </div>
        )}

        <div className="text-center sm:text-left space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-white/90 border border-[#FF85B3]/35 text-[#FF6B9D] font-['Fredoka'] text-xs font-bold shadow-2xs">
            💖 Mãe Atípica &amp; Empreendedora
          </span>
          <h1 className="font-['Fredoka'] text-xl sm:text-2xl font-bold leading-snug">
            <span className="text-[#FF6B9D]">Thalita</span>{' '}
            <span className="text-[#FFB703]">Studio</span>{' '}
            <span className="text-[#00B4D8]">Criativo</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#4A4E69] font-['Nunito'] leading-relaxed max-w-xl">
            Materiais pedagógicos feitos com amor para estimular o desenvolvimento, a autonomia e a
            comunicação infantil.
          </p>
        </div>
      </div>
    </section>
  );
}

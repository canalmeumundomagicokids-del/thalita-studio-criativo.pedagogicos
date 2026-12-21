export interface Testimonial {
  id: string;
  roleTag: string;
  name: string;
  role: string;
  text: string;
  rating?: number;
}

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    roleTag: 'Mãe Atípica',
    name: 'Camila S.',
    role: 'Mãe do Lucas, 4 anos',
    text: 'O fichário PECS mudou a nossa rotina aqui em casa! Material super resistente, plastificado e feito com muito capricho.',
    rating: 5,
  },
  {
    id: 'test-2',
    roleTag: 'Clínica / Fonoaudióloga',
    name: 'Dra. Fernanda R.',
    role: 'Fonoaudióloga Infantil',
    text: 'Uso os recursos da Thalita nos atendimentos da clínica. As crianças amam as cores e a durabilidade do velcro é excelente!',
    rating: 5,
  },
  {
    id: 'test-3',
    roleTag: 'Professora AEE',
    name: 'Prof. Mariana L.',
    role: 'Educação Especial',
    text: 'Chegou tudo perfeitamente embalado e personalizado com o nome. Facilita demais o trabalho em sala de aula!',
    rating: 5,
  },
];

const BADGE_STYLES = [
  'bg-[#FFF0F6] text-[#FF6B9D] border-[#FF85B3]/35',
  'bg-[#F0FAFF] text-[#0099E6] border-[#80D4FF]/40',
  'bg-[#F0FCF9] text-[#00A887] border-[#8CE9D4]/50',
];

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const items = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  return (
    <section
      aria-label="Depoimentos de mães, professoras e clínicas"
      className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 pb-8 sm:pt-6 sm:pb-10"
    >
      <div className="text-center mb-4 sm:mb-6">
        <h2 className="font-['Fredoka'] text-2xl sm:text-3xl font-bold tracking-tight">
          <span aria-hidden="true">⭐ </span>
          <span className="text-[#FF6B9D]">Quem </span>
          <span className="text-[#FFB703]">Usa e </span>
          <span className="text-[#00B4D8]">Recomenda</span>
        </h2>
      </div>

      {/* Carrossel horizontal deslizável no celular e 3 colunas no computador */}
      <div className="flex flex-nowrap overflow-x-auto gap-3 pb-2 snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0">
        {items.map((item, idx) => {
          const stars = Math.min(5, Math.max(1, item.rating ?? 5));
          const badgeStyle = BADGE_STYLES[idx % BADGE_STYLES.length];
          return (
            <article
              key={item.id}
              className="shrink-0 w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start bg-white rounded-2xl border-2 border-[#FFB36B]/25 p-4 shadow-[0_3px_12px_rgba(255,133,179,0.06)] flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-['Fredoka'] font-bold border whitespace-nowrap ${badgeStyle}`}
                  >
                    {item.roleTag}
                  </span>
                  <span
                    className="text-xs leading-none tracking-tight"
                    aria-label={`${stars} de 5 estrelas`}
                  >
                    {'⭐'.repeat(stars)}
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] text-[#4A4E69] leading-relaxed font-['Nunito']">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="pt-2 border-t border-[#FFB36B]/20">
                <p className="font-['Fredoka'] text-xs font-bold text-[#3E2F26] leading-tight">
                  {item.name}
                </p>
                {item.role && (
                  <p className="font-['Fredoka'] text-[11px] font-semibold text-[#FF6B9D] leading-tight mt-0.5">
                    {item.role}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

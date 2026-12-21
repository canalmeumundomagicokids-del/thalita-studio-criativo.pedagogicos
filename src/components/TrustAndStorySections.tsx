import { BookOpen, CalendarClock, ShieldCheck, Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Camila Ferreira',
    role: 'Mãe do Davi (5 anos, TEA) · Campinas/SP',
    text: 'A plastificação é super firme e as cores são vivas de verdade! O Quadro de Rotina Diária e o Fichário PECS ajudaram demais nas transições aqui em casa. Chegou tudo embalado com muito capricho pelos Correios.',
  },
  {
    name: 'Dra. Juliana Rocha',
    role: 'Fonoaudióloga Infantil · Belo Horizonte/MG',
    text: 'Uso o Livro Musical e a Apostila de Pareamento diariamente no consultório. O brilho das imagens prende a atenção das crianças na hora e poder higienizar as páginas com velcro faz toda a diferença entre os atendimentos.',
  },
  {
    name: 'Prof. Mariana Almeida',
    role: 'Educação Especial / AEE · Curitiba/PR',
    text: 'O Combo Alfabetização Lúdica e os kits grafomotores superaram todas as expectativas da nossa sala de recursos. Material resistente, cantos arredondados que não machucam e envio dentro do prazo combinado.',
  },
  {
    name: 'Renato e Paula Costa',
    role: 'Pais da Helena (4 anos) · São Paulo/SP',
    text: 'Pedimos personalizado com o nome e os personagens favoritos da nossa filha e ela se apaixonou assim que abriu a caixa. Dá para sentir o amor em cada detalhe e o atendimento pelo WhatsApp foi super atencioso.',
  },
];

const TIPS = [
  {
    icon: CalendarClock,
    title: '01. Rotina Visual',
    colorHex: '#80D4FF',
    bgPastel: '#F0FAFF',
    border: 'border-[#80D4FF]/40',
    text: 'Comece deixando o Quadro de Rotina na altura dos olhos da criança com 3 a 4 tarefas principais por período. Antecipar o próximo passo traz previsibilidade, reduz a ansiedade e evita crises nas transições.',
  },
  {
    icon: BookOpen,
    title: '02. Pareamento antes da leitura',
    colorHex: '#FF85B3',
    bgPastel: '#FFF0F6',
    border: 'border-[#FF85B3]/40',
    text: 'Antes de cobrar letras e palavras, estimule atividades de pareamento visual, cores, formas e associações lógicas. Isso fortalece a atenção compartilhada e prepara o cérebro para a alfabetização sem frustração.',
  },
  {
    icon: ShieldCheck,
    title: '03. Segurança e Higiene',
    colorHex: '#48CDB0',
    bgPastel: '#F0FCF9',
    border: 'border-[#8CE9D4]/40',
    text: 'Todos os nossos materiais têm cantos arredondados e plastificação selada em Polaseal. Para limpar após o uso em casa ou na clínica, basta passar um pano macio levemente umedecido com álcool 70% ou água e sabão neutro.',
  },
];

interface TrustAndStorySectionsProps {
  founderPhoto?: string | null;
  institutionalBanner?: string | null;
}

export function TrustAndStorySections({
  founderPhoto,
  institutionalBanner,
}: TrustAndStorySectionsProps) {
  return (
    <div className="space-y-12 sm:space-y-16 py-10 sm:py-14 bg-gradient-to-b from-[#FFF9F5] via-white to-[#FFF9F5] border-t border-[#FFB36B]/20">
      {/* Provas Sociais */}
      <section
        aria-label="Avaliações de clientes"
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-['Fredoka'] font-bold text-[#FF85B3] uppercase tracking-wider mb-2 bg-[#FFF0F6] px-3.5 py-1 rounded-full border border-[#FF85B3]/25">
            <span>Depoimentos Reais de Famílias &amp; Terapeutas</span>
            <span>💖</span>
          </div>
          <h2 className="font-['Fredoka'] text-2xl sm:text-3xl font-bold text-[#3E2F26] text-balance">
            💬 O que Dizem Mães, Professores e Terapeutas
          </h2>
          <p className="mt-2 font-['Caveat'] text-lg text-[#FF85B3] font-bold">
            Amor, acolhimento e desenvolvimento que transformam o dia a dia!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="bg-[#FFFFFF] rounded-3xl border-2 border-[#FFB36B]/20 p-5 sm:p-6 shadow-[0_4px_16px_rgba(255,133,179,0.06)] flex flex-col justify-between hover:shadow-[0_8px_24px_rgba(255,133,179,0.12)] transition-shadow"
            >
              <div>
                <div className="flex items-center gap-1 text-[#FFE066] mb-3" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFE066] text-[#FFE066]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#3E2F26] leading-relaxed font-['Nunito']">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#FFB36B]/20">
                <p className="font-['Fredoka'] text-xs sm:text-sm font-bold text-[#3E2F26]">{review.name}</p>
                <p className="font-['Fredoka'] text-[11px] font-semibold text-[#FF85B3]">{review.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quem Somos • Nossa História */}
      <section
        id="quem-somos"
        aria-label="História da Thalita Studio Criativo"
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FFF9F5] to-[#FFF0F6] border-2 border-[#FF85B3]/25 p-3 sm:p-6 shadow-[0_6px_24px_rgba(255,133,179,0.1)] relative overflow-hidden">
          {institutionalBanner ? (
            <div className="w-full space-y-4">
              <div className="w-full rounded-[20px] bg-white border-2 border-[#FF85B3]/25 p-1.5 sm:p-2 shadow-xs">
                <img
                  src={institutionalBanner}
                  alt="Thalita Studio Criativo • Mãe Atípica & Empreendedora • Quem Somos"
                  className="w-full h-auto object-contain rounded-[20px] block"
                />
              </div>

              <div className="pt-1 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="bg-white border-2 border-[#FF85B3]/35 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-['Fredoka'] font-bold text-[#FF85B3] shadow-2xs text-center">
                  💖 Mãe Atípica
                </div>
                <div className="bg-white border-2 border-[#80D4FF]/40 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-['Fredoka'] font-bold text-[#0099E6] shadow-2xs text-center">
                  🖨️ Papelaria &amp; Gráfica Própria
                </div>
                <div className="bg-white border-2 border-[#8CE9D4]/50 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-['Fredoka'] font-bold text-[#48CDB0] shadow-2xs text-center">
                  🧩 Polaseal &amp; Velcro Durável
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3 sm:p-4 flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-10">
              {/* Foto quadrada da fundadora com borda dupla Candy Colors (#FF85B3 e #FFE066) */}
              <div className="shrink-0 flex flex-col items-center">
                <div className="p-2 sm:p-2.5 rounded-[32px] bg-gradient-to-tr from-[#FFE066] via-[#FF85B3] to-[#80D4FF] shadow-[0_12px_32px_rgba(255,133,179,0.22)]">
                  <div className="p-1 sm:p-1.5 rounded-[28px] bg-white border-2 border-[#FFE066]/60">
                    <div
                      className="w-[280px] h-[280px] max-w-[82vw] max-h-[82vw] aspect-square rounded-[24px] overflow-hidden bg-gradient-to-br from-[#FFF0F6] to-[#FFF9F5] border-2 border-[#FF85B3]/50 flex items-center justify-center relative shadow-inner"
                    >
                      {founderPhoto ? (
                        <img
                          src={founderPhoto}
                          alt="Thalita - Mãe atípica, empreendedora e idealizadora da Thalita Studio Criativo"
                          className="w-full h-full aspect-square rounded-[24px] object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                          <div className="w-20 h-20 rounded-full bg-[#FFF0F6] border-2 border-[#FF85B3]/40 flex items-center justify-center text-[#FF85B3] mb-3 shadow-inner">
                            <span className="text-4xl" role="img" aria-label="Thalita">👩‍👧‍👦</span>
                          </div>
                          <span className="font-['Fredoka'] font-bold text-sm text-[#FF6B9D]">
                            Thalita
                          </span>
                          <span className="font-['Caveat'] text-xs text-[#7A685D] mt-0.5">
                            Mãe Atípica &amp; Empreendedora
                          </span>
                          <span className="mt-2.5 text-[11px] text-[#FF85B3] font-['Fredoka'] bg-white px-3 py-1 rounded-full border border-[#FF85B3]/35 shadow-2xs">
                            📸 Foto Original do Ateliê
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <span className="mt-3 font-['Caveat'] text-sm sm:text-base font-bold text-[#FF85B3] tracking-wide text-center">
                  ✨ Thalita • Idealizadora do Studio
                </span>
              </div>

              {/* Conteúdo Institucional Humanizado ao lado da Foto */}
              <div className="flex-1 space-y-3.5 text-center md:text-left">
                {/* Selo: "💖 MÃE ATÍPICA & EMPREENDEDORA" em fonte gordinha "Fredoka" colorida */}
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFF0F6] border-2 border-[#FF85B3]/40 shadow-xs">
                  <span className="font-['Fredoka'] font-bold text-xs sm:text-sm text-[#FF6B9D] tracking-wide">
                    💖 MÃE ATÍPICA &amp; EMPREENDEDORA
                  </span>
                </div>

                <h2 className="font-['Fredoka'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3E2F26] text-balance">
                  <span className="text-[#FF6B9D]">Quem Somos</span>{' '}
                  <span className="text-[#FFB703]">•</span>{' '}
                  <span className="text-[#00B4D8]">Nossa História</span> 💖
                </h2>

                <p className="font-['Caveat'] text-lg sm:text-xl text-[#FF85B3] font-bold">
                  Cada material nasce da experiência de mãe atípica e do amor pelo desenvolvimento infantil!
                </p>

                {/* Texto fiel solicitado pelo usuário */}
                <p className="text-xs sm:text-sm md:text-[15px] text-[#4A4E69] leading-relaxed font-['Nunito']">
                  Olá! Eu sou a Thalita, mãe atípica, empreendedora e idealizadora da Thalita Studio Criativo. Tudo começou dentro de casa, criando materiais lúdicos, visuais e concretos para estimular o desenvolvimento, a autonomia e a comunicação do meu filho. Hoje, transformo essa vivência real em recursos pedagógicos plastificados, duráveis e personalizados com carinho para apoiar famílias, escolas e terapeutas em todo o Brasil.
                </p>

                {/* Selos de Garantia e Acabamento */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="bg-white border-2 border-[#FF85B3]/35 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-['Fredoka'] font-bold text-[#FF85B3] shadow-2xs text-center">
                    💖 Mãe Atípica
                  </div>
                  <div className="bg-white border-2 border-[#80D4FF]/40 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-['Fredoka'] font-bold text-[#0099E6] shadow-2xs text-center">
                    🖨️ Papelaria &amp; Gráfica Própria
                  </div>
                  <div className="bg-white border-2 border-[#8CE9D4]/50 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-['Fredoka'] font-bold text-[#48CDB0] shadow-2xs text-center">
                    🧩 Polaseal &amp; Velcro Durável
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Dicas da Thalita */}
      <section aria-label="Dicas da Thalita" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-['Fredoka'] text-2xl sm:text-3xl font-bold text-[#3E2F26]">
            Dicas da Thalita ✨
          </h2>
          <p className="mt-1 font-['Caveat'] text-lg text-[#FF85B3] font-bold">
            Orientações práticas para aproveitar ao máximo cada recurso pedagógico!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TIPS.map((tip) => {
            const Icon = tip.icon;
            return (
              <article
                key={tip.title}
                className={`bg-[#FFFFFF] rounded-3xl border-2 ${tip.border} p-5 sm:p-6 shadow-[0_4px_16px_rgba(255,133,179,0.06)] flex flex-col`}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mb-3.5 shadow-2xs"
                  style={{ backgroundColor: tip.bgPastel, color: tip.colorHex }}
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <h3 className="font-['Fredoka'] text-sm sm:text-base font-bold text-[#3E2F26]">{tip.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#7A685D] leading-relaxed font-['Nunito']">{tip.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

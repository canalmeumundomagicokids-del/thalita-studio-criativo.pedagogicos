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
    text: 'Comece deixando o Quadro de Rotina na altura dos olhos da criança com 3 a 4 tarefas principais por período. Antecipar o próximo passo traz previsibilidade, reduz a ansiedade e evita crises nas transições.',
  },
  {
    icon: BookOpen,
    title: '02. Pareamento antes da leitura',
    text: 'Antes de cobrar letras e palavras, estimule atividades de pareamento visual, cores, formas e associações lógicas. Isso fortalece a atenção compartilhada e prepara o cérebro para a alfabetização sem frustração.',
  },
  {
    icon: ShieldCheck,
    title: '03. Segurança e Higiene',
    text: 'Todos os nossos materiais têm cantos arredondados e plastificação selada em Polaseal. Para limpar após o uso em casa ou na clínica, basta passar um pano macio levemente umedecido com álcool 70% ou água e sabão neutro.',
  },
];

export function TrustAndStorySections() {
  return (
    <div className="space-y-12 sm:space-y-16 py-10 sm:py-14 bg-gradient-to-b from-[#FBF8F3] via-white to-[#FBF8F3] border-t border-[#EADFD3]">
      {/* Provas Sociais */}
      <section
        aria-label="Avaliações de clientes"
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C57B57] uppercase tracking-wider mb-2">
            <span>Depoimentos Reais</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3E2F26] text-balance">
            💬 O que Dizem Mães, Professores e Terapeutas
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#7A685D]">
            Histórias reais de famílias, escolas e clínicas que usam nossos materiais plastificados no dia a dia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="bg-[#FFFFFF] rounded-2xl border border-[#EADFD3] p-5 sm:p-6 shadow-[0_2px_10px_rgba(62,47,38,0.03)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B88E4A] mb-3" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#B88E4A] text-[#B88E4A]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#3E2F26] leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#EADFD3]">
                <p className="text-xs sm:text-sm font-bold text-[#3E2F26]">{review.name}</p>
                <p className="text-[11px] font-semibold text-[#C57B57]">{review.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quem Sou Eu */}
      <section
        aria-label="História da Thalita Studio Criativo"
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FBF8F3] to-[#F6EDE4] border border-[#EADFD3] p-6 sm:p-10 shadow-[0_2px_12px_rgba(62,47,38,0.04)]">
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3E2F26] text-balance">
              Quem Sou Eu • Uma História de Amor, Necessidade e Propósito 💖
            </h2>

            <p className="text-xs sm:text-sm text-[#7A685D] leading-relaxed">
              Olá, eu sou a Thalita! Sou mãe atípica de uma princesa autista e epiléptica. A nossa
              história começou dentro da minha própria casa, pela necessidade real de criar
              materiais visuais, sensoriais e educativos adaptados para estimular e acolher a minha
              filha no dia a dia. Ao ver o quanto aqueles recursos faziam diferença na vida dela,
              uni essa vivência de mãe com a estrutura profissional da minha papelaria e gráfica —
              onde já atuo há mais de 3 anos — e com a minha formação como Técnica em Enfermagem e
              estudante de Psicopedagogia e Recursos Humanos. Hoje, cada apostila e placa sai do
              nosso ateliê feita à mão, com acabamento plastificado seguro e adaptada com muito
              carinho para ajudar outras famílias, escolas e terapeutas!
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white border border-[#EADFD3] rounded-xl px-4 py-3 text-xs sm:text-sm font-bold text-[#3E2F26] shadow-2xs text-center">
                💖 Mãe Atípica
              </div>
              <div className="bg-white border border-[#EADFD3] rounded-xl px-4 py-3 text-xs sm:text-sm font-bold text-[#3E2F26] shadow-2xs text-center">
                🖨️ Papelaria &amp; Gráfica Própria
              </div>
              <div className="bg-white border border-[#EADFD3] rounded-xl px-4 py-3 text-xs sm:text-sm font-bold text-[#3E2F26] shadow-2xs text-center">
                🧩 Enfermagem &amp; Psicopedagogia
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dicas da Thalita */}
      <section aria-label="Dicas da Thalita" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3E2F26]">
            Dicas da Thalita
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#7A685D]">
            Orientações práticas para aproveitar ao máximo cada recurso pedagógico em casa, na escola ou na clínica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TIPS.map((tip) => {
            const Icon = tip.icon;
            return (
              <article
                key={tip.title}
                className="bg-[#FFFFFF] rounded-2xl border border-[#EADFD3] p-5 sm:p-6 shadow-[0_2px_10px_rgba(62,47,38,0.03)] flex flex-col"
              >
                <div
                  className="w-10 h-10 rounded-full bg-[#FBF8F3] border border-[#EADFD3] flex items-center justify-center text-[#C57B57] mb-3.5"
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#3E2F26]">{tip.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#7A685D] leading-relaxed">{tip.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

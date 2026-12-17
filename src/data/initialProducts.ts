import type { Product } from '../types.ts';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Quadro de Rotina Visual Diária com 40 Pictogramas em Velcro',
    category: 'Rotinas para Autistas',
    price: 54.9,
    description:
      'Ajuda na previsibilidade e redução da ansiedade, organizando tarefas da manhã, tarde e noite.',
    pedagogicalObjective:
      'Promove autonomia, segurança emocional e compreensão da sequência temporal do dia para crianças autistas (TEA) ou em fase de organização de hábitos.',
    finishDetails:
      'Prancha A4 plastificada em Polaseal rígido de alta gramatura, cantos arredondados para segurança e 40 fichas ilustradas com velcro resistente.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/prod_rotina_visual_1797471138681.jpg',
  },
  {
    id: 'prod-2',
    name: 'Prancha de Comunicação Alternativa — Refeições e Necessidades',
    category: 'Rotinas para Autistas',
    price: 36.9,
    description:
      'Material plastificado resistente com pictogramas claros e velcro para facilitar a comunicação funcional.',
    pedagogicalObjective:
      'Amplia a comunicação expressiva e funcional de crianças não verbais ou com atraso de fala, reduzindo frustrações no dia a dia em casa e na escola.',
    finishDetails:
      'Base plastificada impermeável e higienizável com pictogramas de alto contraste e fixação em velcro durável.',
    allowPersonalization: true,
    illustrationKey: 'comunicacao_alternativa',
  },
  {
    id: 'prod-3',
    name: 'Bingo das Sílabas e Alfabetização Lúdica',
    category: 'Alfabetização',
    price: 49.0,
    description:
      'Jogo educativo plastificado para estimular leitura, atenção compartilhada e consciência fonológica.',
    pedagogicalObjective:
      'Desenvolve o reconhecimento de sílabas simples e complexas, associação som-grafema, troca de turnos e foco sustentado em atividades em grupo ou individuais.',
    finishDetails:
      'Cartelas e fichas silábicas totalmente plastificadas, resistentes à umidade e manuseio contínuo em consultórios e salas de aula.',
    allowPersonalization: false,
    imageUrl: '/src/assets/images/prod_bingo_silabas_1797471138537.jpg',
  },
  {
    id: 'prod-4',
    name: 'Prancha Personalizável "Aprendendo Meu Nome"',
    category: 'Alfabetização',
    price: 45.0,
    description:
      'Recurso exclusivo personalizado com o nome da criança, foto opcional e letras móveis em velcro.',
    pedagogicalObjective:
      'Fortalece a identidade pessoal, reconhecimento visual das letras do próprio nome, pareamento letra a letra e iniciação à escrita com caneta apague-e-escreva.',
    finishDetails:
      'Prancha personalizada plastificada com espaço para foto, letras móveis em velcro e linha pautada reutilizável.',
    allowPersonalization: true,
    illustrationKey: 'aprendendo_nome',
  },
  {
    id: 'prod-5',
    name: 'Jogo Pareamento de Sombras e Discriminação Visual',
    category: 'Cognição',
    price: 46.0,
    description:
      'Desenvolve percepção visual, foco, memória e pareamento lógico.',
    pedagogicalObjective:
      'Estimula funções executivas, atenção seletiva, reconhecimento de contornos e categorização visual através de associação figura-sombra.',
    finishDetails:
      'Tabuleiros e cartas plastificadas com acabamento brilhante limpo, cantos arredondados e velcro para encaixe firme.',
    allowPersonalization: false,
    imageUrl: '/src/assets/images/prod_pareamento_sombras_1797471139147.jpg',
  },
  {
    id: 'prod-6',
    name: 'Construindo os Números e Quantidades (1 ao 20)',
    category: 'Cognição',
    price: 42.0,
    description:
      'Atividade interativa com números móveis para associação numérica e raciocínio lógico.',
    pedagogicalObjective:
      'Trabalha contagem um-a-um, correspondência entre numeral e quantidade, sequência numérica do 1 ao 20 e noções iniciais de soma.',
    finishDetails:
      'Fichas numeradas e marcadores táteis plastificados com velcro, fáceis de limpar após cada sessão terapêutica.',
    allowPersonalization: true,
    illustrationKey: 'numeros_quantidades',
  },
  {
    id: 'prod-7',
    name: 'Livro Interativo "Minhas Primeiras 100 Palavras" Plastificado',
    category: 'Linguagem',
    price: 44.9,
    description:
      'Recurso tátil com fichas removíveis em velcro para ampliar o vocabulário e nomeação.',
    pedagogicalObjective:
      'Incentiva a nomeação espontânea, categorização semântica (frutas, animais, objetos, brinquedos) e construção de frases curtas.',
    finishDetails:
      'Apostila encadernada com páginas inteiramente plastificadas e 100 fichas ilustrativas com velcro.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/prod_primeiras_palavras_1797471138806.jpg',
  },
  {
    id: 'prod-8',
    name: 'Kit Estímulo de Fala e Articulação (Ideal para Fonoaudiólogos e Pais)',
    category: 'Linguagem',
    price: 79.0,
    description:
      'Cartões ilustrados para treino de fonemas, sopro e expressão verbal.',
    pedagogicalObjective:
      'Auxilia na estimulação fonoaudiológica de pontos articulatórios, onomatopeias, consciência fonoarticulatória e fluência verbal lúdica.',
    finishDetails:
      'Conjunto completo de cartões plastificados em tamanho ergonômico para mãos pequenas, alta durabilidade e higienização simples.',
    allowPersonalization: true,
    illustrationKey: 'estimulo_fala',
  },
  {
    id: 'prod-9',
    name: 'Escrevendo as Letras — Cursiva e Bastão (Apague e Escreva)',
    category: 'Coordenação motora',
    price: 48.0,
    description:
      'Fichas plastificadas reutilizáveis (acompanha caneta) para treino de coordenação motora fina e traçado.',
    pedagogicalObjective:
      'Aperfeiçoa a direcionalidade da escrita em letra bastão e cursiva, controle de pressão manual e memória motora alfabética.',
    finishDetails:
      'Kit com alfabeto completo plastificado para uso infinito com marcador para quadro branco (acompanha 1 caneta com apagador).',
    allowPersonalization: true,
    illustrationKey: 'escrevendo_letras',
  },
  {
    id: 'prod-10',
    name: 'Prancha de Traçados, Labirintos e Pinça',
    category: 'Coordenação motora',
    price: 42.0,
    description:
      'Estimula o movimento de pinça, firmeza no lápis e coordenação visomotora.',
    pedagogicalObjective:
      'Prepara a musculatura fina da mão para a pré-escrita, desenvolvendo planejamento motor, coordenação olho-mão e controle de traço em curvas e zigue-zagues.',
    finishDetails:
      'Pranchas frente e verso plastificadas em Polaseal espesso, reutilizáveis com canetinha apagável e adaptáveis para treino de pinça.',
    allowPersonalization: true,
    illustrationKey: 'tracados_labirintos',
  },
  {
    id: 'prod-11',
    name: 'Kit Monstrinhos das Emoções — Regulação Emocional',
    category: 'Sócio emocional',
    price: 69.0,
    description:
      'Cards plastificados para identificar alegria, tristeza, raiva, medo e estratégias de calma.',
    pedagogicalObjective:
      'Ajuda a criança a reconhecer sentimentos em si e nos outros, validar emoções e escolher estratégias concretas de autorregulação.',
    finishDetails:
      'Cards ilustrados + termômetro das emoções plastificado com marcador móvel e cantos arredondados.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/prod_monstrinhos_emocoes_1797471138747.jpg',
  },
  {
    id: 'prod-12',
    name: 'Baralho das Expressões e Situações Sociais',
    category: 'Sócio emocional',
    price: 45.0,
    description:
      'Ajuda a compreender expressões faciais, empatia e combinados de convivência.',
    pedagogicalObjective:
      'Favorece a leitura de pistas sociais, compreensão de causa e consequência em interações cotidianas e desenvolvimento de habilidades sociais.',
    finishDetails:
      'Baralho pedagógico com cartas plastificadas de alta resistência, fáceis de manusear e guardar.',
    allowPersonalization: false,
    illustrationKey: 'baralho_expressoes',
  },
  {
    id: 'prod-13',
    name: 'Animais da Fazenda e Seus Habitats — Pareamento Interativo',
    category: 'Ciências',
    price: 49.9,
    description:
      'Explora os animais, sons e ambientes naturais de forma visual e tátil.',
    pedagogicalObjective:
      'Desenvolve conhecimento de mundo, associação animal-habitat, estimulação sonora e raciocínio classificatório.',
    finishDetails:
      'Cenários ilustrados plastificados com animais destacáveis em velcro para montagem tátil repetida.',
    allowPersonalization: false,
    illustrationKey: 'animais_fazenda',
  },
  {
    id: 'prod-14',
    name: 'Estações do Ano, Clima e Corpo Humano Plastificado',
    category: 'Ciências',
    price: 52.0,
    description:
      'Fichas interativas com velcro para aprender sobre natureza, clima e partes do corpo.',
    pedagogicalObjective:
      'Promove consciência corporal, percepção climática, escolha adequada de vestimentas e vocabulário científico inicial.',
    finishDetails:
      'Pranchas temáticas plastificadas com peças móveis em velcro e acabamento lavável e durável.',
    allowPersonalization: true,
    illustrationKey: 'estacoes_clima',
  },
];

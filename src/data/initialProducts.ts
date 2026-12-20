import type { Product } from '../types.ts';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Livro Musical ("Era uma casa...")',
    category: 'Autismo / TEA',
    price: 60.0,
    description:
      'Livro interativo A4 plastificado com fichas musicais em velcro para estimular a fala, ritmo, canto e atenção compartilhada.',
    pedagogicalObjective:
      'Incentiva a expressão verbal, memória auditiva, imitação vocal e interação lúdica entre criança, pais e terapeutas.',
    finishDetails:
      'Livro A4 plastificado em Polaseal resistente, encadernado com espiral seguro, cantos arredondados e fichas removíveis com velcro.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-b732a676.jpg',
  },
  {
    id: 'prod-2',
    name: 'Caixa Sensorial de Areia com Letras ABC',
    category: 'Coordenação Motora',
    price: 65.0,
    description:
      'Recurso tátil e sensorial para traçar letras na areia com o dedo ou pincel, acompanhado de cards alfabéticos plastificados.',
    pedagogicalObjective:
      'Estimula integração sensorial tátil, memória motora das letras do alfabeto, firmeza manual e alfabetização lúdica.',
    finishDetails:
      'Kit completo com caixa sensorial organizada, areia fina higienizada e cartões guia ABC plastificados em Polaseal.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-f2c764e5.jpg',
  },
  {
    id: 'prod-3',
    name: 'Kit Educativo TEA Completo (3 Apostilas + 1 Placa)',
    category: 'Autismo / TEA',
    price: 180.0,
    description:
      'Combo completo com 3 apostilas A4 interativas e 1 placa de apoio visual, desenvolvido para estimular autonomia e comunicação no TEA.',
    pedagogicalObjective:
      'Favorece previsibilidade, engajamento visual, pareamento cognitivo e comunicação funcional sem sobrecarga sensorial.',
    finishDetails:
      '3 apostilas encadernadas plastificadas + 1 placa rígida em Polaseal com cantos arredondados e peças em velcro durável.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-ff636f9c.jpg',
  },
  {
    id: 'prod-4',
    name: 'Kit Cores e Formas Interativo (2 Apostilas)',
    category: 'Cores e Formas',
    price: 100.0,
    description:
      'Combo com 2 apostilas A4 plastificadas e peças móveis em velcro para identificação, classificação e pareamento de cores e formas.',
    pedagogicalObjective:
      'Trabalha discriminação visual, conceitos geométricos iniciais, classificação cromática e raciocínio lógico infantil.',
    finishDetails:
      '2 apostilas A4 encadernadas e totalmente plastificadas em Polaseal com cantos arredondados e velcro de alta fixação.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-87bd649d.jpg',
  },
  {
    id: 'prod-5',
    name: 'Combo Autismo Personalizado com Nome (2 Apostilas + 2 Placas)',
    category: 'Autismo / TEA',
    price: 160.0,
    description:
      'Combo personalizado com o nome da criança contendo 2 apostilas interativas e 2 placas visuais de rotina e comunicação em velcro.',
    pedagogicalObjective:
      'Fortalece a identidade pessoal, previsibilidade da rotina diária, redução da ansiedade e autonomia nas atividades cotidianas.',
    finishDetails:
      '2 apostilas plastificadas + 2 placas A4 rígidas personalizadas com o nome da criança, cantos arredondados e velcro resistente.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-5b2cd3e6.jpg',
  },
  {
    id: 'prod-6',
    name: 'Combo Alfabetização Lúdica (3 Apostilas)',
    category: 'Alfabetização',
    price: 150.0,
    description:
      'Combo com 3 apostilas A4 plastificadas voltadas para reconhecimento de letras, sílabas, formação de palavras e leitura inicial.',
    pedagogicalObjective:
      'Desenvolve consciência fonológica, associação letra-som, atenção compartilhada e prazer pela leitura de forma concreta.',
    finishDetails:
      '3 apostilas A4 encadernadas e plastificadas em Polaseal com peças móveis em velcro e páginas apague e escreva.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-f782724e.jpg',
  },
  {
    id: 'prod-7',
    name: 'Apostila Coordenação Motora (Apague e Escreva)',
    category: 'Coordenação Motora',
    price: 60.0,
    description:
      'Apostila A4 plastificada reutilizável com traçados, linhas e labirintos divertidos para treinar firmeza no lápis (acompanha caneta).',
    pedagogicalObjective:
      'Prepara a musculatura fina da mão para a pré-escrita, desenvolvendo planejamento motor, pinça e coordenação visomotora.',
    finishDetails:
      'Apostila A4 encadernada e plastificada em Polaseal brilhante reutilizável com caneta apagável e cantos arredondados.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-2816b9fa.jpg',
  },
  {
    id: 'prod-8',
    name: 'Livro Grafomotor (Letras e Traçados)',
    category: 'Coordenação Motora',
    price: 60.0,
    description:
      'Livro A4 plastificado apague e escreva com percursos guiados e treino progressivo das letras para desenvolver escrita firme e fluida.',
    pedagogicalObjective:
      'Aperfeiçoa a direcionalidade da escrita, controle de pressão manual, coordenação olho-mão e memória motora alfabética.',
    finishDetails:
      'Livro A4 encadernado e plastificado em Polaseal resistente, reutilizável e fácil de higienizar.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-9dd4ad4c.jpg',
  },
  {
    id: 'prod-9',
    name: 'Livro de Inglês Ilustrado (Colors & Vocabulário)',
    category: 'Inglês Lúdico',
    price: 60.0,
    description:
      'Livro interativo A4 plastificado com fichas removíveis em velcro para aprender cores e vocabulário básico em inglês brincando.',
    pedagogicalObjective:
      'Estimula a nomeação bilíngue, associação palavra-imagem, ampliação de vocabulário e interesse por novos idiomas.',
    finishDetails:
      'Livro A4 encadernado e plastificado em Polaseal com cantos arredondados e fichas móveis em velcro.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-c2e89bcf.jpg',
  },
  {
    id: 'prod-10',
    name: 'Livro de Pareamento Visual',
    category: 'Pareamento',
    price: 60.0,
    description:
      'Livro A4 plastificado com atividades de pareamento figura-figura e sombras em velcro para estimular foco e percepção visual.',
    pedagogicalObjective:
      'Desenvolve atenção seletiva, discriminação visual, concentração e correspondência lógica um-a-um.',
    finishDetails:
      'Livro A4 encadernado e plastificado em Polaseal resistente com cantos arredondados e velcro firme.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-56d5159a.jpg',
  },
  {
    id: 'prod-11',
    name: 'Apostila Vida Diária (AVDs — Higiene e Autonomia)',
    category: 'Vida Diária (AVDs)',
    price: 60.0,
    description:
      'Apostila A4 plastificada focada em Atividades de Vida Diária (escovar dentes, banho, vestir-se) com sequência visual em velcro.',
    pedagogicalObjective:
      'Apoia o treino passo a passo de autocuidado, higiene pessoal e independência funcional para crianças com TEA.',
    finishDetails:
      'Apostila A4 encadernada e plastificada em Polaseal lavável, cantos arredondados e fichas em velcro durável.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-7e595fee.jpg',
  },
  {
    id: 'prod-12',
    name: 'Quadro de Rotina Diária com Velcro (Placa)',
    category: 'Rotina Visual',
    price: 40.0,
    description:
      'Placa A4 plastificada com pictogramas em velcro para organizar manhã, tarde e noite com clareza, previsibilidade e calma.',
    pedagogicalObjective:
      'Reduz a ansiedade nas transições entre atividades e promove organização temporal e autonomia no dia a dia.',
    finishDetails:
      'Placa avulsa A4 plastificada em Polaseal rígido de alta gramatura, cantos arredondados e fichas em velcro.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-4964fa81.jpg',
  },
  {
    id: 'prod-13',
    name: 'Apostila de Atividades Números e Quantidades',
    category: 'Cores e Formas',
    price: 60.0,
    description:
      'Apostila A4 plastificada interativa com numerais e fichas de contagem em velcro para associar números e quantidades brincando.',
    pedagogicalObjective:
      'Trabalha contagem um-a-um, correspondência numeral-quantidade, sequência numérica e raciocínio lógico matemático.',
    finishDetails:
      'Apostila A4 encadernada e plastificada em Polaseal com peças móveis em velcro e alta resistência.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-03bec7bf.jpg',
  },
  {
    id: 'prod-14',
    name: 'Livro Quebra-Cabeça Cognitivo',
    category: 'Cores e Formas',
    price: 60.0,
    description:
      'Livro A4 plastificado com quebra-cabeças ilustrados em velcro de dificuldade progressiva para estimular lógica e percepção espacial.',
    pedagogicalObjective:
      'Desenvolve análise parte-todo, planejamento visual, persistência e coordenação visomotora.',
    finishDetails:
      'Livro A4 encadernado e plastificado em Polaseal rígido com cantos arredondados e peças em velcro.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-9e2cbc9c.jpg',
  },
  {
    id: 'prod-15',
    name: 'Apostila Categorizando Ambientes (O que tem na geladeira/casa)',
    category: 'Vida Diária (AVDs)',
    price: 60.0,
    description:
      'Apostila A4 plastificada com velcro para identificar alimentos e objetos pertencentes à geladeira, cozinha, quarto e banheiro.',
    pedagogicalObjective:
      'Estimula conhecimento de mundo, categorização semântica, vocabulário funcional e noção dos ambientes da casa.',
    finishDetails:
      'Apostila A4 encadernada e plastificada em Polaseal resistente com peças removíveis em velcro.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-807cfc1b.jpg',
  },
  {
    id: 'prod-16',
    name: 'Livro da Associação Lógica',
    category: 'Pareamento',
    price: 60.0,
    description:
      'Livro interativo A4 plastificado com pares lógicos em velcro (ex: sapato e pé, chuva e guarda-chuva) para estimular conexões mentais.',
    pedagogicalObjective:
      'Aprimora raciocínio lógico, compreensão de relações de uso e função, atenção e linguagem expressiva.',
    finishDetails:
      'Livro A4 encadernado e plastificado em Polaseal com cantos arredondados e velcro durável.',
    allowPersonalization: true,
    imageUrl: '/src/assets/images/products/prod-fdc42689.jpg',
  },
  {
    id: 'prod-17',
    name: 'Livro dos Opostos Ilustrado',
    category: 'Autismo / TEA',
    price: 60.0,
    description:
      'Livro A4 plastificado com pares de opostos e sentimentos (alegre/triste, calmo/agitado, grande/pequeno) em fichas com velcro.',
    pedagogicalObjective:
      'Ajuda a compreender contrastes, emoções opostas, autorregulação e vocabulário afetivo e descritivo.',
    finishDetails:
      'Livro A4 encadernado e plastificado em Polaseal resistente com cantos arredondados e velcro firme.',
    allowPersonalization: true,
    illustrationKey: 'opostos_ilustrado',
  },
  {
    id: 'prod-18',
    name: 'Fichário PECS A5 Completo de Comunicação',
    category: 'Autismo / TEA',
    price: 90.0,
    description:
      'Fichário portátil tamanho A5 plastificado com divisórias, tira de sentença e pictogramas em velcro para comunicação alternativa (PECS).',
    pedagogicalObjective:
      'Promove comunicação funcional e autônoma para crianças não verbais ou com atraso de fala em qualquer ambiente.',
    finishDetails:
      'Fichário A5 resistente com páginas plastificadas em Polaseal, tira de frase frontal e pictogramas com velcro.',
    allowPersonalization: true,
    illustrationKey: 'fichario_pecs',
  },
  {
    id: 'prod-19',
    name: 'Apostila Digital TEA e Rotinas em PDF',
    category: 'Materiais em PDF',
    price: 35.0,
    description:
      'Arquivo digital em PDF de alta qualidade pronto para imprimir, montar ou laminar em casa ou na escola com pictogramas de rotina diária.',
    pedagogicalObjective:
      'Oferece acesso ágil e econômico para terapeutas e pais imprimirem fichas visuais e sequências estruturadas.',
    finishDetails:
      'Arquivo digital PDF enviado imediatamente após a confirmação via WhatsApp ou e-mail com guia de impressão.',
    allowPersonalization: false,
    illustrationKey: 'comunicacao_alternativa',
  },
  {
    id: 'prod-20',
    name: 'Combo Alfabetização e Grafomotor em PDF',
    category: 'Materiais em PDF',
    price: 39.0,
    description:
      'Kit digital completo em PDF para treino de traçados, pareamento de letras e coordenação motora fina com ilustrações exclusivas.',
    pedagogicalObjective:
      'Estimula a consciência fonológica e o controle do lápis com fichas que podem ser impressas quantas vezes precisar.',
    finishDetails:
      'Download instantâneo em formato PDF de alta resolução, pronto para folhas tamanho A4.',
    allowPersonalization: false,
    illustrationKey: 'escrevendo_letras',
  },
];

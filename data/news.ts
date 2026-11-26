import { ImageSourcePropType } from "react-native";

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  lead: string;
  category: string;
  author: string;
  publishedAt: string;
  image: ImageSourcePropType;
  caption: string;
  isHero?: boolean;
  isTopRead?: boolean;
  sections: ArticleSection[];
}

export const CATEGORIES = [
  "Todas",
  "Política",
  "Economia",
  "Cultura",
  "Saúde",
  "Tecnologia",
  "Esportes",
] as const;

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "ir-5mil",
    title: "Lula sanciona isenção do Imposto de Renda para quem ganha até R$ 5 mil",
    lead: "Contribuintes com salários entre R$ 5 mil e R$ 7.350 mensais terão descontos. Medida já começa a valer em janeiro de 2026.",
    category: "Economia",
    author: "Pedro Augusto",
    publishedAt: "28 de Novembro de 2025",
    image: require("../assets/images/noticia-lula.jpg"),
    caption: "Presidente da República durante cerimônia de sanção.",
    isHero: true,
    sections: [
      {
        paragraphs: [
          "A Presidência da República sancionou, nesta sexta-feira, o projeto de lei que isenta o Imposto de Renda (IR) para trabalhadores com renda mensal de até R$ 5.000,00. A medida é uma das promessas de campanha e visa aliviar a carga tributária da classe média.",
        ],
      },
      {
        heading: "Detalhes da Nova Tabela",
        paragraphs: [
          "A nova regra estabelece uma faixa de isenção maior, ajustando a tabela que estava defasada há anos. Segundo o Ministério da Fazenda, a mudança impactará positivamente cerca de 13 milhões de contribuintes.",
          "O presidente Lula sancionou, nesta quarta-feira (26/11), a lei que amplia a faixa de isenção do Imposto de Renda Pessoa Física para quem ganha até R$ 5 mil por mês e estabelece descontos para rendas de até R$ 7.350 mensais. Esta é uma das medidas mais aguardadas de 2025 na área econômica e passa a valer para a declaração do ano que vem.",
          "No total, cerca de 15 milhões de brasileiros vão deixar de pagar imposto de renda com a nova lei, sendo 10 milhões que passarão a ser isentos e outros 5 milhões que contarão com redução no imposto.",
          "Para compensar os cofres públicos pela perda de arrecadação, a nova lei aumenta a taxação de altas rendas, a partir de R$ 600 mil anuais. A estimativa é de que este aumento da carga alcance 140 mil brasileiros de alta renda, com alíquota máxima de até 10% sobre os rendimentos.",
          "Entre 2023 e 2026, o governo dará isenção total de IR para aproximadamente 20 milhões de brasileiros e redução para outros 5 milhões, totalizando cerca de 25 milhões de beneficiados.",
        ],
      },
    ],
  },
  {
    id: "homem-aranha",
    title: "Morre Danny Seagren, primeiro ator a interpretar o Homem-Aranha, aos 81 anos.",
    lead: "Ator norte-americano estreou o traje do super-herói em filmes.",
    category: "Cultura",
    author: "Pedro Augusto",
    publishedAt: "28 de Novembro de 2025",
    image: require("../assets/images/homem-aranha.jpg"),
    caption: "Danny Seagren foi o primeiro Homem-Aranha a usar traje conhecido até hoje.",
    sections: [
      {
        paragraphs: [
          "O ator norte-americano Danny Seagren morreu aos 81 anos, segundo a imprensa internacional noticiou nesta semana. A morte, no entanto, aconteceu no dia 10 de novembro. Danny ficou conhecido por ser o primeiro ator a interpretar o Homem-Aranha no cinema, e por ser um dos dubladores de Garibaldo, da Vila Sésamo.",
          "A morte foi confirmada por familiares de Danny, que vivia em Little River, na Carolina do Sul, nos Estados Unidos. Ele nasceu e cresceu em Minneapolis, Minnesota, até que sua carreira deslanchou e o levou para Nova York.",
          "A carreira de Danny foi marcada por trabalhos na série de TV The Electric Company (1974-1977), que tinha no elenco nomes como Morgan Freeman e Rita Moreno, e em Spidey Super Stories (1974-1977). Nas produções, ele foi o primeiro a representar o Homem-Aranha, abrindo espaço para versões futuras vividas por Tobey Maguire, Andrew Garfield e Tom Holland.",
          "Danny também foi criador de marionetes para Jim Henson, o autor dos Muppets, e dublou Garibaldo em vários episódios da Vila Sésamo entre 1969 e 1986. Nos últimos anos, chegou a participar de convenções como a Comic Con, deixando esposa e filhos.",
        ],
      },
    ],
  },
  {
    id: "bolsonaro-pf",
    title: "Bolsonaro começa a cumprir pena de 27 anos de prisão em sala da Polícia Federal.",
    lead: "Ex-presidente começará a cumprir pena de 27 anos e três meses de prisão por envolvimento no plano de golpe.",
    category: "Política",
    author: "Pedro Augusto",
    publishedAt: "03 de Dezembro de 2025",
    image: require("../assets/images/noticia3.jpg"),
    caption: "Bolsonaro foi levado para uma cela especial na Superintendência da PF em Brasília no dia 22.",
    sections: [
      {
        paragraphs: [
          "A Primeira Turma do Supremo Tribunal Federal (STF) apoiou por unanimidade a decisão do ministro Alexandre de Moraes de encerrar o processo que condenou o ex-presidente Jair Bolsonaro (PL) a mais de 27 anos de prisão por tentativa de golpe de Estado e outros crimes.",
          "Moraes já havia determinado que o ex-presidente fique na mesma sala especial onde estava preso preventivamente desde sábado (22/11), na Superintendência da Polícia Federal em Brasília. A decisão veio após a defesa deixar de apresentar novos embargos de declaração, cujo prazo se esgotou na segunda-feira (24/11).",
        ],
      },
      {
        heading: "A cela especial de Bolsonaro",
        paragraphs: [
          "O local onde está, chamado sala de Estado-Maior, foi adaptado e é privativo. A cela é composta por banheiro reservado, cama, televisão, frigobar, ar-condicionado e uma mesa de trabalho.",
          "Na decisão, o ministro estabelece ainda que todas as visitas deverão ser previamente autorizadas pelo Supremo Tribunal Federal, salvo os advogados regularmente constituídos nos autos e equipe médica.",
        ],
      },
    ],
  },
  {
    id: "operacao-mare",
    title: "Operação na Maré tem tiroteios, Linha Amarela fechada, criança baleada e sala da UFRJ atingida.",
    lead: "Ação policial no Rio de Janeiro provocou interdições em vias expressas e suspensão de aulas na região.",
    category: "Política",
    author: "Redação FocusNews",
    publishedAt: "28 de Novembro de 2025",
    image: require("../assets/images/noticia4.jpg"),
    caption: "Operação na Maré impactou o trânsito na Linha Amarela e arredores.",
    sections: [
      {
        paragraphs: [
          "Uma operação policial no Complexo da Maré, na Zona Norte do Rio de Janeiro, provocou intensos tiroteios desde as primeiras horas da manhã, levando ao fechamento temporário da Linha Amarela nos dois sentidos.",
          "Durante os confrontos, uma criança foi baleada e encaminhada para atendimento médico. Uma sala de aula da Universidade Federal do Rio de Janeiro (UFRJ), localizada na Ilha do Fundão, também foi atingida por disparos, levando à suspensão de atividades acadêmicas.",
        ],
      },
    ],
  },
  {
    id: "vacina-dengue",
    title: "Anvisa assina termo de compromisso para a vacina da dengue do Butantan.",
    lead: "Acordo representa avanço decisivo no processo de aprovação e produção nacional do imunizante.",
    category: "Saúde",
    author: "Redação FocusNews",
    publishedAt: "28 de Novembro de 2025",
    image: require("../assets/images/noticia5.jpg"),
    caption: "Vacina contra a dengue desenvolvida pelo Instituto Butantan.",
    sections: [
      {
        paragraphs: [
          "A Agência Nacional de Vigilância Sanitária (Anvisa) assinou um termo de compromisso com o Instituto Butantan para dar continuidade à análise regulatória da vacina contra a dengue desenvolvida pelo instituto paulista.",
          "O imunizante, aplicado em dose única, tem como objetivo ampliar a capacidade de proteção da população brasileira contra os quatro sorotipos do vírus da dengue.",
        ],
      },
    ],
  },
  {
    id: "efeito-dino-senado",
    title: "'Efeito Dino' paira sobre Messias, e cresce clima contra ele no Senado.",
    lead: "Articulações nos bastidores do Senado indicam resistência crescente entre parlamentares.",
    category: "Política",
    author: "Redação FocusNews",
    publishedAt: "28 de Novembro de 2025",
    image: require("../assets/images/noticia6.jpg"),
    caption: "Bastidores políticos no Senado Federal em Brasília.",
    sections: [
      {
        paragraphs: [
          "Senadores passaram a demonstrar maior resistência em torno de eventuais indicações do Executivo após os desdobramentos recentes envolvendo decisões no Supremo Tribunal Federal.",
          "Lideranças partidárias avaliam que o cenário exigirá maior articulação política do governo para garantir apoio no plenário.",
        ],
      },
    ],
  },
];

export interface TopReadItem {
  id: string;
  title: string;
  articleId?: string;
}

export const TOP_READ_ITEMS: TopReadItem[] = [
  {
    id: "mais-lida-1",
    title: "Empresa X anuncia investimento recorde em energia limpa.",
    articleId: "ir-5mil",
  },
  {
    id: "mais-lida-2",
    title: "Descubra os 5 melhores destinos de viagem para 2026.",
    articleId: "homem-aranha",
  },
  {
    id: "mais-lida-3",
    title: "Análise: O impacto da inteligência artificial no mercado de trabalho.",
    articleId: "vacina-dengue",
  },
  {
    id: "mais-lida-4",
    title: "Previsão: O que esperar do próximo trimestre na bolsa de valores.",
    articleId: "bolsonaro-pf",
  },
];

export const HERO_IMAGE = require("../assets/images/imagem-secao-hero.jpg");
export const LOGO_IMAGE = require("../assets/images/logo.png");

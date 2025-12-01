import { Imovel, HistoricoArremate } from './types';

// Dados mock de imóveis para demonstração do MVP
export const imoveisLeilao: Imovel[] = [
  {
    id: '1',
    titulo: 'Casa 3 Quartos - Jardim das Américas',
    descricao: 'Casa ampla com 3 quartos, 2 banheiros, garagem para 2 carros. Ótima localização próxima a comércios e escolas.',
    tipo: 'casa',
    endereco: {
      rua: 'Rua das Flores',
      numero: '245',
      bairro: 'Jardim das Américas',
      cidade: 'Londrina',
      estado: 'PR',
      cep: '86047-000'
    },
    valores: {
      avaliacao: 350000,
      minimo: 180000,
      percentualDesconto: 48.6
    },
    leilao: {
      tipo: 'extrajudicial',
      data: '2024-02-15',
      hora: '14:00',
      banco: 'Caixa Econômica Federal',
      leiloeiro: 'Zukerman Leilões',
      linkOficial: 'https://www.zukerman.com.br/leilao/12345',
      editalUrl: 'https://www.zukerman.com.br/edital/12345.pdf',
      modalidadeId: 2 // 2º Leilão (Caixa / SFI)
    },
    caracteristicas: {
      area: 180,
      quartos: 3,
      banheiros: 2,
      vagas: 2,
      situacao: 'desocupado'
    },
    imagens: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'
    ],
    analiseIA: {
      resumoEdital: 'Imóvel em leilão extrajudicial da Caixa Econômica Federal. Propriedade desocupada, sem registro de ocupantes. Não há menção a dívidas condominiais no edital. Venda realizada no estado em que se encontra (ad corpus).',
      checklist: {
        tipoLeilao: 'Extrajudicial',
        ocupacao: 'Desocupado',
        dividasCondominiais: 'Não informado',
        dividasIPTU: 'Possível - verificar na prefeitura',
        valorMercado: 380000,
        estaBarato: true,
        nivelRisco: 'baixo',
        statusAvaliacao: 'vale',
        sugestao: 'Excelente oportunidade com desconto de 48%'
      },
      problemasIdentificados: [
        'Venda ad corpus - imóvel vendido no estado em que se encontra',
        'ITBI é responsabilidade do arrematante',
        'Necessário verificar débitos de IPTU na prefeitura'
      ],
      veredito: 'Este imóvel apresenta excelente potencial de investimento. Com desconto de 48% sobre o valor de avaliação e situação desocupada, o risco é considerado baixo. O valor está significativamente abaixo do mercado regional.',
      orientacoes: {
        antesLeilao: [
          'Visitar o imóvel pessoalmente',
          'Verificar débitos de IPTU na prefeitura',
          'Consultar matrícula atualizada no cartório',
          'Preparar documentação pessoal (RG, CPF, comprovante residência)',
          'Garantir disponibilidade de recursos para lance e custos'
        ],
        depoisLeilao: [
          'Pagar o valor arrematado no prazo estipulado',
          'Recolher ITBI na prefeitura (2-3% do valor)',
          'Solicitar carta de arrematação',
          'Registrar a arrematação no cartório de imóveis',
          'Transferir contas de água, luz e gás para seu nome'
        ]
      }
    }
  },
  {
    id: '2',
    titulo: 'Apartamento 2 Quartos - Centro',
    descricao: 'Apartamento no centro da cidade, próximo a todos os serviços. 2 quartos, 1 banheiro, 1 vaga.',
    tipo: 'apartamento',
    endereco: {
      rua: 'Avenida Paraná',
      numero: '1520',
      bairro: 'Centro',
      cidade: 'Londrina',
      estado: 'PR',
      cep: '86020-000'
    },
    valores: {
      avaliacao: 280000,
      minimo: 168000,
      percentualDesconto: 40
    },
    leilao: {
      tipo: 'judicial',
      data: '2024-02-20',
      hora: '15:00',
      banco: 'Banco do Brasil',
      leiloeiro: 'Sodré Santoro',
      linkOficial: 'https://www.sodresantoro.com.br/leilao/67890',
      modalidadeId: 7 // Leilão Extrajudicial BB
    },
    caracteristicas: {
      area: 75,
      quartos: 2,
      banheiros: 1,
      vagas: 1,
      situacao: 'ocupado'
    },
    imagens: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop'
    ],
    analiseIA: {
      resumoEdital: 'Imóvel em leilão judicial. Propriedade ocupada por terceiros. Consta no edital a existência de dívidas condominiais no valor aproximado de R$ 8.500. Arrematante assume todas as dívidas.',
      checklist: {
        tipoLeilao: 'Judicial',
        ocupacao: 'Ocupado',
        dividasCondominiais: 'Sim - R$ 8.500',
        dividasIPTU: 'Possível - verificar',
        valorMercado: 290000,
        estaBarato: true,
        nivelRisco: 'medio',
        statusAvaliacao: 'cuidado',
        sugestao: 'Bom desconto, mas requer ação de despejo'
      },
      problemasIdentificados: [
        'Imóvel ocupado - necessário processo de despejo',
        'Dívidas condominiais de R$ 8.500 são de responsabilidade do arrematante',
        'Processo judicial pode demorar 6-12 meses para desocupação',
        'Custos adicionais com advogado para despejo'
      ],
      veredito: 'Imóvel com bom potencial de lucro, mas apresenta risco moderado devido à ocupação. É necessário considerar custos adicionais com processo de despejo (R$ 3.000 a R$ 8.000) e tempo de espera. Recomendado para investidores experientes.',
      orientacoes: {
        antesLeilao: [
          'Consultar advogado especializado em despejos',
          'Calcular custos totais (lance + dívidas + despejo + ITBI)',
          'Verificar tempo médio de despejo na comarca',
          'Analisar se o lucro compensa o tempo de espera',
          'Visitar o imóvel externamente (não é possível entrar)'
        ],
        depoisLeilao: [
          'Contratar advogado imediatamente para ação de imissão de posse',
          'Pagar dívidas condominiais para evitar novos débitos',
          'Aguardar decisão judicial (6-12 meses em média)',
          'Após desocupação, fazer vistoria completa',
          'Realizar reformas necessárias antes de vender/alugar'
        ]
      }
    }
  },
  {
    id: '3',
    titulo: 'Terreno Comercial - Zona Norte',
    descricao: 'Terreno comercial de esquina, excelente para construção de comércio ou prédio residencial.',
    tipo: 'terreno',
    endereco: {
      rua: 'Rua Pernambuco',
      numero: '890',
      bairro: 'Zona Norte',
      cidade: 'Londrina',
      estado: 'PR',
      cep: '86060-000'
    },
    valores: {
      avaliacao: 420000,
      minimo: 252000,
      percentualDesconto: 40
    },
    leilao: {
      tipo: 'extrajudicial',
      data: '2024-02-18',
      hora: '10:00',
      banco: 'Santander',
      leiloeiro: 'Mega Leilões',
      linkOficial: 'https://www.megaleiloes.com.br/leilao/54321',
      modalidadeId: 10 // Leilão Extrajudicial (Privados)
    },
    caracteristicas: {
      area: 450,
      situacao: 'desocupado'
    },
    imagens: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop'
    ]
  },
  {
    id: '4',
    titulo: 'Casa 4 Quartos - Gleba Palhano',
    descricao: 'Casa de alto padrão em condomínio fechado. 4 suítes, piscina, churrasqueira.',
    tipo: 'casa',
    endereco: {
      rua: 'Rua dos Ipês',
      numero: '156',
      bairro: 'Gleba Palhano',
      cidade: 'Londrina',
      estado: 'PR',
      cep: '86055-000'
    },
    valores: {
      avaliacao: 850000,
      minimo: 595000,
      percentualDesconto: 30
    },
    leilao: {
      tipo: 'extrajudicial',
      data: '2024-02-25',
      hora: '16:00',
      banco: 'Itaú',
      leiloeiro: 'Freitas Leilões',
      linkOficial: 'https://www.freitasleiloes.com.br/leilao/98765',
      modalidadeId: 11 // Venda Direta (Privados)
    },
    caracteristicas: {
      area: 320,
      quartos: 4,
      banheiros: 5,
      vagas: 4,
      situacao: 'desocupado'
    },
    imagens: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop'
    ]
  },
  {
    id: '5',
    titulo: 'Apartamento 3 Quartos - Lago Parque',
    descricao: 'Apartamento amplo com vista para o lago. 3 quartos sendo 1 suíte, 2 vagas.',
    tipo: 'apartamento',
    endereco: {
      rua: 'Avenida Madre Leônia Milito',
      numero: '2500',
      bairro: 'Lago Parque',
      cidade: 'Londrina',
      estado: 'PR',
      cep: '86041-000'
    },
    valores: {
      avaliacao: 480000,
      minimo: 336000,
      percentualDesconto: 30
    },
    leilao: {
      tipo: 'judicial',
      data: '2024-02-22',
      hora: '14:30',
      banco: 'Bradesco',
      leiloeiro: 'Superbid',
      linkOficial: 'https://www.superbid.net/leilao/11223',
      modalidadeId: 10 // Leilão Extrajudicial (Privados)
    },
    caracteristicas: {
      area: 110,
      quartos: 3,
      banheiros: 2,
      vagas: 2,
      situacao: 'nao_informado'
    },
    imagens: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop'
    ]
  },
  {
    id: '6',
    titulo: 'Sala Comercial - Shopping Center',
    descricao: 'Sala comercial em shopping center, ótima localização para consultório ou escritório.',
    tipo: 'comercial',
    endereco: {
      rua: 'Avenida Higienópolis',
      numero: '1200',
      bairro: 'Centro',
      cidade: 'Londrina',
      estado: 'PR',
      cep: '86020-000'
    },
    valores: {
      avaliacao: 180000,
      minimo: 126000,
      percentualDesconto: 30
    },
    leilao: {
      tipo: 'extrajudicial',
      data: '2024-02-28',
      hora: '11:00',
      banco: 'Banrisul',
      leiloeiro: 'Lance Judicial',
      linkOficial: 'https://www.lancejudicial.com.br/leilao/44556',
      modalidadeId: 12 // Proposta/Oferta (Privados)
    },
    caracteristicas: {
      area: 45,
      situacao: 'desocupado'
    },
    imagens: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop'
    ]
  }
];

// Histórico de arrematações para análise regional
export const historicoArremates: HistoricoArremate[] = [
  // Londrina - PR
  {
    id: 'h1',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Jardim das Américas',
    tipoImovel: 'casa',
    valorAvaliacao: 320000,
    valorArremate: 185000,
    percentualDesconto: 42.2,
    dataLeilao: '2024-01-10',
    banco: 'Caixa Econômica Federal',
    situacao: 'desocupado'
  },
  {
    id: 'h2',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Centro',
    tipoImovel: 'apartamento',
    valorAvaliacao: 250000,
    valorArremate: 175000,
    percentualDesconto: 30,
    dataLeilao: '2024-01-15',
    banco: 'Banco do Brasil',
    situacao: 'ocupado'
  },
  {
    id: 'h3',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Gleba Palhano',
    tipoImovel: 'casa',
    valorAvaliacao: 780000,
    valorArremate: 585000,
    percentualDesconto: 25,
    dataLeilao: '2023-12-20',
    banco: 'Itaú',
    situacao: 'desocupado'
  },
  {
    id: 'h4',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Lago Parque',
    tipoImovel: 'apartamento',
    valorAvaliacao: 450000,
    valorArremate: 315000,
    percentualDesconto: 30,
    dataLeilao: '2023-12-05',
    banco: 'Bradesco',
    situacao: 'desocupado'
  },
  {
    id: 'h5',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Zona Norte',
    tipoImovel: 'terreno',
    valorAvaliacao: 380000,
    valorArremate: 228000,
    percentualDesconto: 40,
    dataLeilao: '2023-11-18',
    banco: 'Santander',
    situacao: 'desocupado'
  },
  {
    id: 'h6',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Centro',
    tipoImovel: 'comercial',
    valorAvaliacao: 195000,
    valorArremate: 136500,
    percentualDesconto: 30,
    dataLeilao: '2023-11-05',
    banco: 'Banrisul',
    situacao: 'desocupado'
  },
  {
    id: 'h7',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Jardim das Américas',
    tipoImovel: 'casa',
    valorAvaliacao: 410000,
    valorArremate: 246000,
    percentualDesconto: 40,
    dataLeilao: '2023-10-22',
    banco: 'Caixa Econômica Federal',
    situacao: 'ocupado'
  },
  {
    id: 'h8',
    cidade: 'Londrina',
    estado: 'PR',
    bairro: 'Gleba Palhano',
    tipoImovel: 'apartamento',
    valorAvaliacao: 520000,
    valorArremate: 364000,
    percentualDesconto: 30,
    dataLeilao: '2023-10-10',
    banco: 'Itaú',
    situacao: 'desocupado'
  },

  // Curitiba - PR
  {
    id: 'h9',
    cidade: 'Curitiba',
    estado: 'PR',
    bairro: 'Batel',
    tipoImovel: 'apartamento',
    valorAvaliacao: 680000,
    valorArremate: 476000,
    percentualDesconto: 30,
    dataLeilao: '2024-01-20',
    banco: 'Bradesco',
    situacao: 'desocupado'
  },
  {
    id: 'h10',
    cidade: 'Curitiba',
    estado: 'PR',
    bairro: 'Centro',
    tipoImovel: 'comercial',
    valorAvaliacao: 420000,
    valorArremate: 252000,
    percentualDesconto: 40,
    dataLeilao: '2024-01-08',
    banco: 'Caixa Econômica Federal',
    situacao: 'desocupado'
  },
  {
    id: 'h11',
    cidade: 'Curitiba',
    estado: 'PR',
    bairro: 'Água Verde',
    tipoImovel: 'casa',
    valorAvaliacao: 890000,
    valorArremate: 623000,
    percentualDesconto: 30,
    dataLeilao: '2023-12-15',
    banco: 'Santander',
    situacao: 'desocupado'
  },
  {
    id: 'h12',
    cidade: 'Curitiba',
    estado: 'PR',
    bairro: 'Portão',
    tipoImovel: 'apartamento',
    valorAvaliacao: 380000,
    valorArremate: 266000,
    percentualDesconto: 30,
    dataLeilao: '2023-11-28',
    banco: 'Banco do Brasil',
    situacao: 'ocupado'
  },

  // São Paulo - SP
  {
    id: 'h13',
    cidade: 'São Paulo',
    estado: 'SP',
    bairro: 'Vila Mariana',
    tipoImovel: 'apartamento',
    valorAvaliacao: 850000,
    valorArremate: 595000,
    percentualDesconto: 30,
    dataLeilao: '2024-01-25',
    banco: 'Itaú',
    situacao: 'desocupado'
  },
  {
    id: 'h14',
    cidade: 'São Paulo',
    estado: 'SP',
    bairro: 'Mooca',
    tipoImovel: 'casa',
    valorAvaliacao: 720000,
    valorArremate: 432000,
    percentualDesconto: 40,
    dataLeilao: '2024-01-12',
    banco: 'Caixa Econômica Federal',
    situacao: 'ocupado'
  },
  {
    id: 'h15',
    cidade: 'São Paulo',
    estado: 'SP',
    bairro: 'Tatuapé',
    tipoImovel: 'apartamento',
    valorAvaliacao: 620000,
    valorArremate: 434000,
    percentualDesconto: 30,
    dataLeilao: '2023-12-18',
    banco: 'Bradesco',
    situacao: 'desocupado'
  },
  {
    id: 'h16',
    cidade: 'São Paulo',
    estado: 'SP',
    bairro: 'Centro',
    tipoImovel: 'comercial',
    valorAvaliacao: 980000,
    valorArremate: 588000,
    percentualDesconto: 40,
    dataLeilao: '2023-11-30',
    banco: 'Santander',
    situacao: 'desocupado'
  },

  // Rio de Janeiro - RJ
  {
    id: 'h17',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    bairro: 'Copacabana',
    tipoImovel: 'apartamento',
    valorAvaliacao: 920000,
    valorArremate: 644000,
    percentualDesconto: 30,
    dataLeilao: '2024-01-18',
    banco: 'Banco do Brasil',
    situacao: 'desocupado'
  },
  {
    id: 'h18',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    bairro: 'Tijuca',
    tipoImovel: 'casa',
    valorAvaliacao: 780000,
    valorArremate: 468000,
    percentualDesconto: 40,
    dataLeilao: '2023-12-22',
    banco: 'Caixa Econômica Federal',
    situacao: 'ocupado'
  },
  {
    id: 'h19',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    bairro: 'Botafogo',
    tipoImovel: 'apartamento',
    valorAvaliacao: 680000,
    valorArremate: 476000,
    percentualDesconto: 30,
    dataLeilao: '2023-11-15',
    banco: 'Itaú',
    situacao: 'desocupado'
  },
  {
    id: 'h20',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    bairro: 'Centro',
    tipoImovel: 'comercial',
    valorAvaliacao: 1200000,
    valorArremate: 720000,
    percentualDesconto: 40,
    dataLeilao: '2023-10-28',
    banco: 'Bradesco',
    situacao: 'desocupado'
  }
];

// Bancos disponíveis
export const bancos = [
  'Caixa Econômica Federal',
  'Banco do Brasil',
  'Santander',
  'Itaú',
  'Bradesco',
  'Banrisul',
  'Safra'
];

// Estados brasileiros
export const estados = [
  { sigla: 'AC', nome: 'Acre' },
  { sigla: 'AL', nome: 'Alagoas' },
  { sigla: 'AP', nome: 'Amapá' },
  { sigla: 'AM', nome: 'Amazonas' },
  { sigla: 'BA', nome: 'Bahia' },
  { sigla: 'CE', nome: 'Ceará' },
  { sigla: 'DF', nome: 'Distrito Federal' },
  { sigla: 'ES', nome: 'Espírito Santo' },
  { sigla: 'GO', nome: 'Goiás' },
  { sigla: 'MA', nome: 'Maranhão' },
  { sigla: 'MT', nome: 'Mato Grosso' },
  { sigla: 'MS', nome: 'Mato Grosso do Sul' },
  { sigla: 'MG', nome: 'Minas Gerais' },
  { sigla: 'PA', nome: 'Pará' },
  { sigla: 'PB', nome: 'Paraíba' },
  { sigla: 'PR', nome: 'Paraná' },
  { sigla: 'PE', nome: 'Pernambuco' },
  { sigla: 'PI', nome: 'Piauí' },
  { sigla: 'RJ', nome: 'Rio de Janeiro' },
  { sigla: 'RN', nome: 'Rio Grande do Norte' },
  { sigla: 'RS', nome: 'Rio Grande do Sul' },
  { sigla: 'RO', nome: 'Rondônia' },
  { sigla: 'RR', nome: 'Roraima' },
  { sigla: 'SC', nome: 'Santa Catarina' },
  { sigla: 'SP', nome: 'São Paulo' },
  { sigla: 'SE', nome: 'Sergipe' },
  { sigla: 'TO', nome: 'Tocantins' }
];

// Modalidades de Leilões - Somente Bancos

export interface Modalidade {
  id: number;
  nome: string;
  categoria: string;
  descricao: string;
  descricaoCurta: string;
  banco: 'caixa' | 'bb' | 'privados' | 'todos';
}

export const modalidades: Modalidade[] = [
  {
    id: 1,
    nome: "1º Leilão (Caixa / SFI)",
    categoria: "Leilão",
    descricao: "Primeira praça com lance mínimo igual à avaliação. Realizado por leiloeiro, com comissão.",
    descricaoCurta: "Primeira oportunidade, com lance mínimo igual à avaliação.",
    banco: "caixa"
  },
  {
    id: 2,
    nome: "2º Leilão (Caixa / SFI)",
    categoria: "Leilão",
    descricao: "Segunda praça com valor mínimo reduzido. Maior desconto. Realizado por leiloeiro, com comissão.",
    descricaoCurta: "Segunda tentativa, valores reduzidos e maiores descontos.",
    banco: "caixa"
  },
  {
    id: 3,
    nome: "Licitação Aberta (Caixa)",
    categoria: "Licitação",
    descricao: "Venda pública por edital. Pode ter disputa ou proposta. Pode ter comissão dependendo do edital.",
    descricaoCurta: "Venda pública da Caixa conforme edital.",
    banco: "caixa"
  },
  {
    id: 4,
    nome: "Venda Online (Caixa)",
    categoria: "Venda Online",
    descricao: "Venda digital com lances e cronômetro. Sem comissão de leiloeiro.",
    descricaoCurta: "Lances digitais em tempo real. Sem comissão.",
    banco: "caixa"
  },
  {
    id: 5,
    nome: "Venda Direta Online (Caixa)",
    categoria: "Venda Direta",
    descricao: "Compra imediata sem disputa. Sem comissão de leiloeiro.",
    descricaoCurta: "Compra imediata sem disputa.",
    banco: "caixa"
  },
  {
    id: 6,
    nome: "Leilão BB",
    categoria: "Leilão",
    descricao: "Leilão de imóveis retomados pelo Banco do Brasil. Feito por leiloeiro.",
    descricaoCurta: "Imóveis retomados pelo Banco do Brasil, com disputa entre lances.",
    banco: "bb"
  },
  {
    id: 7,
    nome: "Leilão Extrajudicial BB",
    categoria: "Leilão Extrajudicial",
    descricao: "Leilão por alienação fiduciária. 1º e 2º leilão conforme lei 9.514/97.",
    descricaoCurta: "1º e 2º Leilão conforme lei da alienação fiduciária.",
    banco: "bb"
  },
  {
    id: 8,
    nome: "Venda Direta BB",
    categoria: "Venda Direta",
    descricao: "Venda imediata com valor fixo sem disputa.",
    descricaoCurta: "Imóvel com preço fixo, sem disputa.",
    banco: "bb"
  },
  {
    id: 9,
    nome: "Proposta/Oferta BB",
    categoria: "Oferta",
    descricao: "Envio de proposta para avaliação do banco. Sem disputa entre participantes.",
    descricaoCurta: "O cliente envia uma proposta e o banco decide aceitar ou não.",
    banco: "bb"
  },
  {
    id: 10,
    nome: "Leilão Extrajudicial (Privados)",
    categoria: "Leilão Extrajudicial",
    descricao: "Leilões extrajudiciais de bancos privados como Bradesco, Santander e Itaú.",
    descricaoCurta: "Leilões de Bradesco, Itaú, Santander e outros.",
    banco: "privados"
  },
  {
    id: 11,
    nome: "Venda Direta (Privados)",
    categoria: "Venda Direta",
    descricao: "Imóveis de estoque dos bancos privados vendidos com valor fixo.",
    descricaoCurta: "Imóveis com preço fixo.",
    banco: "privados"
  },
  {
    id: 12,
    nome: "Proposta/Oferta (Privados)",
    categoria: "Oferta",
    descricao: "Modalidade onde o comprador envia sua proposta diretamente ao banco privado.",
    descricaoCurta: "Proposta enviada diretamente ao banco privado.",
    banco: "privados"
  }
];

// Função auxiliar para obter modalidade por ID
export function getModalidadeById(id: number): Modalidade | undefined {
  return modalidades.find(m => m.id === id);
}

// Função auxiliar para obter modalidades por banco
export function getModalidadesByBanco(banco: string): Modalidade[] {
  const bancoNormalizado = banco.toLowerCase();
  
  if (bancoNormalizado.includes('caixa')) {
    return modalidades.filter(m => m.banco === 'caixa');
  }
  
  if (bancoNormalizado.includes('brasil') || bancoNormalizado.includes('bb')) {
    return modalidades.filter(m => m.banco === 'bb');
  }
  
  // Bancos privados (Bradesco, Santander, Itaú, Banrisul, Safra)
  return modalidades.filter(m => m.banco === 'privados');
}

// Categorias únicas
export const categorias = Array.from(new Set(modalidades.map(m => m.categoria)));

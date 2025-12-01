// Tipos do sistema de leilões

export type TipoImovel = 'casa' | 'apartamento' | 'terreno' | 'comercial' | 'rural';
export type TipoLeilao = 'judicial' | 'extrajudicial';
export type SituacaoImovel = 'ocupado' | 'desocupado' | 'nao_informado';
export type NivelRisco = 'baixo' | 'medio' | 'alto';
export type StatusAvaliacao = 'vale' | 'nao_vale' | 'cuidado';

export interface Imovel {
  id: string;
  titulo: string;
  descricao: string;
  tipo: TipoImovel;
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  };
  valores: {
    avaliacao: number;
    minimo: number;
    percentualDesconto: number;
  };
  leilao: {
    tipo: TipoLeilao;
    data: string;
    hora: string;
    banco: string;
    leiloeiro: string;
    linkOficial: string;
    editalUrl?: string;
    modalidadeId?: number; // ID da modalidade de leilão
  };
  caracteristicas: {
    area: number;
    quartos?: number;
    banheiros?: number;
    vagas?: number;
    situacao: SituacaoImovel;
  };
  imagens: string[];
  analiseIA?: AnaliseIA;
}

export interface AnaliseIA {
  resumoEdital: string;
  checklist: {
    tipoLeilao: string;
    ocupacao: string;
    dividasCondominiais: string;
    dividasIPTU: string;
    valorMercado: number;
    estaBarato: boolean;
    nivelRisco: NivelRisco;
    statusAvaliacao: StatusAvaliacao;
    sugestao: string;
  };
  problemasIdentificados: string[];
  veredito: string;
  orientacoes: {
    antesLeilao: string[];
    depoisLeilao: string[];
  };
}

export interface FiltrosBusca {
  cidade?: string;
  estado?: string;
  bairro?: string;
  tipoImovel?: TipoImovel[];
  precoMin?: number;
  precoMax?: number;
  banco?: string[];
  tipoLeilao?: TipoLeilao[];
  situacao?: SituacaoImovel[];
  dataLeilaoInicio?: string;
  dataLeilaoFim?: string;
  modalidade?: number[]; // IDs das modalidades
}

export interface HistoricoArremate {
  id: string;
  cidade: string;
  estado: string;
  bairro: string;
  tipoImovel: TipoImovel;
  valorAvaliacao: number;
  valorArremate: number;
  percentualDesconto: number;
  dataLeilao: string;
  banco: string;
  situacao: SituacaoImovel;
}

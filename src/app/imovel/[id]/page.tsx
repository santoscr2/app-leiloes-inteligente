'use client';

import { use } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, MapPin, Calendar, DollarSign, Home, Bed, Bath, Car, Square,
  AlertTriangle, CheckCircle, XCircle, TrendingDown, ExternalLink, 
  FileText, Brain, Shield, Clock, ChevronRight, Sparkles, Info, Tag
} from 'lucide-react';
import { imoveisLeilao } from '@/lib/mock-data';
import { getModalidadeById } from '@/lib/modalidades';

export default function ImovelDetalhes({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const imovel = imoveisLeilao.find(i => i.id === id);

  if (!imovel) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Imóvel não encontrado</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Voltar para busca
          </Link>
        </div>
      </div>
    );
  }

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(valor);
  };

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const getRiscoColor = (risco: string) => {
    if (risco === 'baixo') return 'text-green-600 dark:text-green-400';
    if (risco === 'medio') return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getRiscoIcon = (risco: string) => {
    if (risco === 'baixo') return <CheckCircle className="w-6 h-6" />;
    if (risco === 'medio') return <AlertTriangle className="w-6 h-6" />;
    return <XCircle className="w-6 h-6" />;
  };

  const getStatusColor = (status: string) => {
    if (status === 'vale') return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    if (status === 'cuidado') return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
  };

  const getStatusLabel = (status: string) => {
    if (status === 'vale') return 'Vale a Pena';
    if (status === 'cuidado') return 'Atenção Necessária';
    return 'Não Recomendado';
  };

  const modalidade = imovel.leilao.modalidadeId ? getModalidadeById(imovel.leilao.modalidadeId) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Voltar para busca</span>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Galeria de Imagens */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
              <div className="relative h-96">
                <img
                  src={imovel.imagens[0]}
                  alt={imovel.titulo}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-full font-bold text-2xl shadow-lg">
                  -{imovel.valores.percentualDesconto.toFixed(0)}%
                </div>
              </div>
              {imovel.imagens.length > 1 && (
                <div className="grid grid-cols-4 gap-2 p-4">
                  {imovel.imagens.slice(1).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`Foto ${idx + 2}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Informações Básicas */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {imovel.titulo}
                </h1>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-5 h-5" />
                  <span>
                    {imovel.endereco.rua}, {imovel.endereco.numero} - {imovel.endereco.bairro}
                  </span>
                </div>
                <div className="text-gray-600 dark:text-gray-400 mt-1">
                  {imovel.endereco.cidade} - {imovel.endereco.estado} | CEP: {imovel.endereco.cep}
                </div>
              </div>

              {/* Modalidade de Leilão */}
              {modalidade && (
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-3">
                    <Tag className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-1">
                        Modalidade: {modalidade.categoria}
                      </div>
                      <div className="text-lg font-bold text-blue-800 dark:text-blue-300 mb-2">
                        {modalidade.nome}
                      </div>
                      <div className="text-sm text-blue-700 dark:text-blue-300">
                        {modalidade.descricao}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {imovel.caracteristicas.quartos && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <Bed className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Quartos</div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {imovel.caracteristicas.quartos}
                      </div>
                    </div>
                  </div>
                )}
                {imovel.caracteristicas.banheiros && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <Bath className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Banheiros</div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {imovel.caracteristicas.banheiros}
                      </div>
                    </div>
                  </div>
                )}
                {imovel.caracteristicas.vagas && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <Car className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Vagas</div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {imovel.caracteristicas.vagas}
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                  <Square className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Área</div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {imovel.caracteristicas.area}m²
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Descrição</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {imovel.descricao}
                </p>
              </div>
            </div>

            {/* Análise IA */}
            {imovel.analiseIA && (
              <>
                {/* Resumo do Edital */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl shadow-xl p-6 border-2 border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Resumo do Edital (IA)
                    </h2>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {imovel.analiseIA.resumoEdital}
                  </p>
                </div>

                {/* Checklist de Riscos */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Checklist de Análise
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Tipo de Leilão</div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {imovel.analiseIA.checklist.tipoLeilao}
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Ocupação</div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {imovel.analiseIA.checklist.ocupacao}
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Dívidas Condominiais</div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {imovel.analiseIA.checklist.dividasCondominiais}
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Dívida IPTU</div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {imovel.analiseIA.checklist.dividasIPTU}
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Valor de Mercado</div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {formatarMoeda(imovel.analiseIA.checklist.valorMercado)}
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Está Barato?</div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {imovel.analiseIA.checklist.estaBarato ? 'Sim, ótima oportunidade' : 'Preço justo'}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={getRiscoColor(imovel.analiseIA.checklist.nivelRisco)}>
                          {getRiscoIcon(imovel.analiseIA.checklist.nivelRisco)}
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Nível de Risco</div>
                          <div className={`text-xl font-bold ${getRiscoColor(imovel.analiseIA.checklist.nivelRisco)}`}>
                            {imovel.analiseIA.checklist.nivelRisco.toUpperCase()}
                          </div>
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-full font-semibold ${getStatusColor(imovel.analiseIA.checklist.statusAvaliacao)}`}>
                        {getStatusLabel(imovel.analiseIA.checklist.statusAvaliacao)}
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">
                      {imovel.analiseIA.checklist.sugestao}
                    </p>
                  </div>
                </div>

                {/* Problemas Identificados */}
                {imovel.analiseIA.problemasIdentificados.length > 0 && (
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl shadow-xl p-6 border-2 border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-center gap-3 mb-4">
                      <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Pontos de Atenção
                      </h2>
                    </div>
                    <ul className="space-y-3">
                      {imovel.analiseIA.problemasIdentificados.map((problema, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <ChevronRight className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 dark:text-gray-300">{problema}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Veredito IA */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-xl p-6 border-2 border-purple-200 dark:border-purple-800">
                  <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Veredito da IA
                    </h2>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    {imovel.analiseIA.veredito}
                  </p>
                </div>

                {/* Orientações */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Antes do Leilão */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Antes do Leilão
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {imovel.analiseIA.orientacoes.antesLeilao.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Depois do Leilão */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Depois do Leilão
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {imovel.analiseIA.orientacoes.depoisLeilao.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <ChevronRight className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Card de Valores */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sticky top-24">
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Valor de Avaliação</div>
                  <div className="text-xl text-gray-500 dark:text-gray-400 line-through">
                    {formatarMoeda(imovel.valores.avaliacao)}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Lance Mínimo</div>
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                    {formatarMoeda(imovel.valores.minimo)}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-semibold">
                    <TrendingDown className="w-4 h-4" />
                    Economia de {formatarMoeda(imovel.valores.avaliacao - imovel.valores.minimo)}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 dark:text-gray-400">Data do Leilão:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {formatarData(imovel.leilao.data)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 dark:text-gray-400">Horário:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {imovel.leilao.hora}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Home className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 dark:text-gray-400">Banco:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {imovel.leilao.banco}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 dark:text-gray-400">Leiloeiro:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {imovel.leilao.leiloeiro}
                    </span>
                  </div>
                </div>

                <a
                  href={imovel.leilao.linkOficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  Acessar Leilão Oficial
                  <ExternalLink className="w-5 h-5" />
                </a>

                {imovel.leilao.editalUrl && (
                  <a
                    href={imovel.leilao.editalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2"
                  >
                    <FileText className="w-5 h-5" />
                    Ver Edital Completo
                  </a>
                )}
              </div>
            </div>

            {/* Informações Adicionais */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border-2 border-blue-200 dark:border-blue-800">
              <div className="flex items-start gap-3">
                <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Dica Importante</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    Sempre visite o imóvel pessoalmente antes de dar o lance. Verifique a documentação no cartório e consulte um advogado especializado em leilões.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useMemo } from 'react';
import { Sparkles, TrendingUp, MapPin, Filter, User, LogIn } from 'lucide-react';
import Link from 'next/link';
import SearchFilters from '@/components/custom/search-filters';
import PropertyCard from '@/components/custom/property-card';
import { imoveisLeilao } from '@/lib/mock-data';
import { FiltrosBusca, Imovel } from '@/lib/types';

export default function Home() {
  const [filtros, setFiltros] = useState<FiltrosBusca>({});
  const [imoveisFiltrados, setImoveisFiltrados] = useState<Imovel[]>(imoveisLeilao);

  const handleSearch = (novosFiltros: FiltrosBusca) => {
    setFiltros(novosFiltros);
    
    let resultado = [...imoveisLeilao];

    // Filtro por cidade
    if (novosFiltros.cidade) {
      resultado = resultado.filter(imovel =>
        imovel.endereco.cidade.toLowerCase().includes(novosFiltros.cidade!.toLowerCase())
      );
    }

    // Filtro por estado
    if (novosFiltros.estado) {
      resultado = resultado.filter(imovel =>
        imovel.endereco.estado === novosFiltros.estado
      );
    }

    // Filtro por bairro
    if (novosFiltros.bairro) {
      resultado = resultado.filter(imovel =>
        imovel.endereco.bairro.toLowerCase().includes(novosFiltros.bairro!.toLowerCase())
      );
    }

    // Filtro por tipo de imóvel
    if (novosFiltros.tipoImovel && novosFiltros.tipoImovel.length > 0) {
      resultado = resultado.filter(imovel =>
        novosFiltros.tipoImovel!.includes(imovel.tipo)
      );
    }

    // Filtro por preço
    if (novosFiltros.precoMin) {
      resultado = resultado.filter(imovel =>
        imovel.valores.minimo >= novosFiltros.precoMin!
      );
    }
    if (novosFiltros.precoMax) {
      resultado = resultado.filter(imovel =>
        imovel.valores.minimo <= novosFiltros.precoMax!
      );
    }

    // Filtro por banco
    if (novosFiltros.banco && novosFiltros.banco.length > 0) {
      resultado = resultado.filter(imovel =>
        novosFiltros.banco!.includes(imovel.leilao.banco)
      );
    }

    // Filtro por tipo de leilão
    if (novosFiltros.tipoLeilao && novosFiltros.tipoLeilao.length > 0) {
      resultado = resultado.filter(imovel =>
        novosFiltros.tipoLeilao!.includes(imovel.leilao.tipo)
      );
    }

    // Filtro por situação
    if (novosFiltros.situacao && novosFiltros.situacao.length > 0) {
      resultado = resultado.filter(imovel =>
        novosFiltros.situacao!.includes(imovel.caracteristicas.situacao)
      );
    }

    // Filtro por data do leilão
    if (novosFiltros.dataLeilaoInicio) {
      resultado = resultado.filter(imovel =>
        imovel.leilao.data >= novosFiltros.dataLeilaoInicio!
      );
    }
    if (novosFiltros.dataLeilaoFim) {
      resultado = resultado.filter(imovel =>
        imovel.leilao.data <= novosFiltros.dataLeilaoFim!
      );
    }

    setImoveisFiltrados(resultado);
  };

  const estatisticas = useMemo(() => {
    const total = imoveisFiltrados.length;
    const descontoMedio = imoveisFiltrados.reduce((acc, imovel) => 
      acc + imovel.valores.percentualDesconto, 0) / total || 0;
    const menorPreco = Math.min(...imoveisFiltrados.map(i => i.valores.minimo));
    const maiorDesconto = Math.max(...imoveisFiltrados.map(i => i.valores.percentualDesconto));

    return { total, descontoMedio, menorPreco, maiorDesconto };
  }, [imoveisFiltrados]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Leilões IA
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Busca inteligente de imóveis
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-6 text-sm">
                <Link
                  href="/historico"
                  className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Histórico</span>
                </Link>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>Todo o Brasil</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">Entrar</span>
                </Link>
                <Link
                  href="/auth/registro"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Criar conta</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Encontre o imóvel perfeito em
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> leilão</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Busca unificada em todos os bancos e leiloeiros do Brasil. Análise inteligente com IA para decisões seguras.
          </p>
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span>Plano Premium por apenas R$ 19,90/mês</span>
          </div>
        </div>

        {/* Filtros de Busca */}
        <SearchFilters onSearch={handleSearch} />

        {/* Estatísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total de Imóveis</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{estatisticas.total}</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Desconto Médio</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {estatisticas.descontoMedio.toFixed(0)}%
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Menor Preço</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).format(estatisticas.menorPreco)}
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Maior Desconto</div>
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {estatisticas.maiorDesconto.toFixed(0)}%
            </div>
          </div>
        </div>
      </section>

      {/* Listagem de Imóveis */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {imoveisFiltrados.length} {imoveisFiltrados.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Filter className="w-4 h-4" />
            <span>Ordenado por desconto</span>
          </div>
        </div>

        {imoveisFiltrados.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Nenhum imóvel encontrado
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Tente ajustar os filtros de busca para encontrar mais opções
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {imoveisFiltrados
              .sort((a, b) => b.valores.percentualDesconto - a.valores.percentualDesconto)
              .map((imovel) => (
                <PropertyCard key={imovel.id} imovel={imovel} />
              ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p className="text-sm">
              © 2024 Leilões IA - Busca inteligente de imóveis em leilão
            </p>
            <p className="text-xs mt-2">
              Análise automatizada com inteligência artificial para decisões seguras
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

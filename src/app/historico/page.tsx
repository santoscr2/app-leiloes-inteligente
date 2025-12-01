'use client';

import { useState, useMemo } from 'react';
import { 
  TrendingDown, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  Home,
  Building2,
  Filter,
  BarChart3,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { historicoArremates, estados } from '@/lib/mock-data';
import { TipoImovel } from '@/lib/types';

interface FiltrosHistorico {
  cidade?: string;
  estado?: string;
  bairro?: string;
  tipoImovel?: TipoImovel[];
  periodoMeses?: number;
}

export default function HistoricoPage() {
  const [filtros, setFiltros] = useState<FiltrosHistorico>({
    periodoMeses: 12
  });

  // Filtrar histórico
  const historicoFiltrado = useMemo(() => {
    let resultado = [...historicoArremates];

    // Filtro por cidade
    if (filtros.cidade) {
      resultado = resultado.filter(h =>
        h.cidade.toLowerCase().includes(filtros.cidade!.toLowerCase())
      );
    }

    // Filtro por estado
    if (filtros.estado) {
      resultado = resultado.filter(h => h.estado === filtros.estado);
    }

    // Filtro por bairro
    if (filtros.bairro) {
      resultado = resultado.filter(h =>
        h.bairro.toLowerCase().includes(filtros.bairro!.toLowerCase())
      );
    }

    // Filtro por tipo de imóvel
    if (filtros.tipoImovel && filtros.tipoImovel.length > 0) {
      resultado = resultado.filter(h =>
        filtros.tipoImovel!.includes(h.tipoImovel)
      );
    }

    // Filtro por período
    if (filtros.periodoMeses) {
      const dataLimite = new Date();
      dataLimite.setMonth(dataLimite.getMonth() - filtros.periodoMeses);
      resultado = resultado.filter(h =>
        new Date(h.dataLeilao) >= dataLimite
      );
    }

    return resultado;
  }, [filtros]);

  // Estatísticas do histórico
  const estatisticas = useMemo(() => {
    if (historicoFiltrado.length === 0) {
      return {
        total: 0,
        descontoMedio: 0,
        menorDesconto: 0,
        maiorDesconto: 0,
        valorMedioAvaliacao: 0,
        valorMedioArremate: 0,
        tendencia: 'estavel' as 'subindo' | 'caindo' | 'estavel'
      };
    }

    const total = historicoFiltrado.length;
    const descontoMedio = historicoFiltrado.reduce((acc, h) => 
      acc + h.percentualDesconto, 0) / total;
    const menorDesconto = Math.min(...historicoFiltrado.map(h => h.percentualDesconto));
    const maiorDesconto = Math.max(...historicoFiltrado.map(h => h.percentualDesconto));
    const valorMedioAvaliacao = historicoFiltrado.reduce((acc, h) => 
      acc + h.valorAvaliacao, 0) / total;
    const valorMedioArremate = historicoFiltrado.reduce((acc, h) => 
      acc + h.valorArremate, 0) / total;

    // Calcular tendência (últimos 3 vs primeiros 3)
    const ordenados = [...historicoFiltrado].sort((a, b) => 
      new Date(a.dataLeilao).getTime() - new Date(b.dataLeilao).getTime()
    );
    const primeiros = ordenados.slice(0, Math.min(3, ordenados.length));
    const ultimos = ordenados.slice(-Math.min(3, ordenados.length));
    
    const descontoPrimeiros = primeiros.reduce((acc, h) => acc + h.percentualDesconto, 0) / primeiros.length;
    const descontoUltimos = ultimos.reduce((acc, h) => acc + h.percentualDesconto, 0) / ultimos.length;
    
    let tendencia: 'subindo' | 'caindo' | 'estavel' = 'estavel';
    if (descontoUltimos > descontoPrimeiros + 5) tendencia = 'subindo';
    else if (descontoUltimos < descontoPrimeiros - 5) tendencia = 'caindo';

    return {
      total,
      descontoMedio,
      menorDesconto,
      maiorDesconto,
      valorMedioAvaliacao,
      valorMedioArremate,
      tendencia
    };
  }, [historicoFiltrado]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Voltar</span>
              </Link>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-700" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    Histórico de Arrematações
                  </h1>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Análise de leilões anteriores por região
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8 space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Histórico de
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"> Arrematações</span>
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Consulte arrematações anteriores para entender tendências de preços e descontos na sua região de interesse
          </p>
        </div>

        {/* Filtros */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Filtros de Busca
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Estado */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Estado
              </label>
              <select
                value={filtros.estado || ''}
                onChange={(e) => setFiltros({ ...filtros, estado: e.target.value || undefined })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 dark:text-white"
              >
                <option value="">Todos os estados</option>
                {estados.map(estado => (
                  <option key={estado.sigla} value={estado.sigla}>
                    {estado.nome}
                  </option>
                ))}
              </select>
            </div>

            {/* Cidade */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Cidade
              </label>
              <input
                type="text"
                placeholder="Ex: Londrina"
                value={filtros.cidade || ''}
                onChange={(e) => setFiltros({ ...filtros, cidade: e.target.value || undefined })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500"
              />
            </div>

            {/* Bairro */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Bairro (opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: Centro"
                value={filtros.bairro || ''}
                onChange={(e) => setFiltros({ ...filtros, bairro: e.target.value || undefined })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500"
              />
            </div>

            {/* Período */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Período
              </label>
              <select
                value={filtros.periodoMeses || 12}
                onChange={(e) => setFiltros({ ...filtros, periodoMeses: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 dark:text-white"
              >
                <option value={6}>Últimos 6 meses</option>
                <option value={12}>Últimos 12 meses</option>
                <option value={24}>Últimos 24 meses</option>
                <option value={36}>Últimos 36 meses</option>
              </select>
            </div>
          </div>

          {/* Tipo de Imóvel */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tipo de Imóvel
            </label>
            <div className="flex flex-wrap gap-2">
              {(['casa', 'apartamento', 'terreno', 'comercial', 'rural'] as TipoImovel[]).map(tipo => {
                const isSelected = filtros.tipoImovel?.includes(tipo);
                return (
                  <button
                    key={tipo}
                    onClick={() => {
                      const current = filtros.tipoImovel || [];
                      const updated = isSelected
                        ? current.filter(t => t !== tipo)
                        : [...current, tipo];
                      setFiltros({ ...filtros, tipoImovel: updated.length > 0 ? updated : undefined });
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isSelected
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {estatisticas.total}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Desconto Médio</div>
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {estatisticas.descontoMedio.toFixed(1)}%
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Menor Desconto</div>
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {estatisticas.menorDesconto.toFixed(1)}%
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Maior Desconto</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {estatisticas.maiorDesconto.toFixed(1)}%
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Valor Médio</div>
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).format(estatisticas.valorMedioArremate)}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Tendência</div>
            <div className="flex items-center gap-2">
              {estatisticas.tendencia === 'subindo' && (
                <>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span className="text-lg font-bold text-green-600">Subindo</span>
                </>
              )}
              {estatisticas.tendencia === 'caindo' && (
                <>
                  <TrendingDown className="w-5 h-5 text-red-600" />
                  <span className="text-lg font-bold text-red-600">Caindo</span>
                </>
              )}
              {estatisticas.tendencia === 'estavel' && (
                <span className="text-lg font-bold text-gray-600 dark:text-gray-400">Estável</span>
              )}
            </div>
          </div>
        </div>

        {/* Lista de Histórico */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {historicoFiltrado.length} {historicoFiltrado.length === 1 ? 'arrematação encontrada' : 'arrematações encontradas'}
            </h3>
          </div>

          {historicoFiltrado.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl shadow-md">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Nenhuma arrematação encontrada
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Tente ajustar os filtros para encontrar mais resultados
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {historicoFiltrado
                .sort((a, b) => new Date(b.dataLeilao).getTime() - new Date(a.dataLeilao).getTime())
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      {/* Informações principais */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900 dark:to-indigo-900 rounded-lg flex items-center justify-center">
                            {item.tipoImovel === 'casa' && <Home className="w-6 h-6 text-purple-600 dark:text-purple-400" />}
                            {item.tipoImovel === 'apartamento' && <Building2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />}
                            {item.tipoImovel === 'terreno' && <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />}
                            {item.tipoImovel === 'comercial' && <Building2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />}
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900 dark:text-white capitalize">
                              {item.tipoImovel}
                            </h4>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <MapPin className="w-4 h-4" />
                              <span>{item.bairro}, {item.cidade} - {item.estado}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium">
                            {item.banco}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.situacao === 'desocupado'
                              ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                              : 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300'
                          }`}>
                            {item.situacao === 'desocupado' ? 'Desocupado' : 'Ocupado'}
                          </span>
                          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(item.dataLeilao).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                      </div>

                      {/* Valores */}
                      <div className="flex flex-col md:items-end gap-2">
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          Avaliação: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).format(item.valorAvaliacao)}
                        </div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).format(item.valorArremate)}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-bold text-lg shadow-md">
                            -{item.percentualDesconto.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p className="text-sm">
              © 2024 Leilões IA - Histórico de arrematações
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, MapPin, DollarSign, Home, Calendar, Tag } from 'lucide-react';
import { FiltrosBusca, TipoImovel, TipoLeilao, SituacaoImovel } from '@/lib/types';
import { bancos, estados } from '@/lib/mock-data';
import { modalidades, categorias } from '@/lib/modalidades';

interface SearchFiltersProps {
  onSearch: (filtros: FiltrosBusca) => void;
}

export default function SearchFilters({ onSearch }: SearchFiltersProps) {
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const [filtros, setFiltros] = useState<FiltrosBusca>({
    cidade: '',
    estado: 'PR',
    precoMin: undefined,
    precoMax: undefined
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filtros);
  };

  const tiposImovel: { value: TipoImovel; label: string }[] = [
    { value: 'casa', label: 'Casa' },
    { value: 'apartamento', label: 'Apartamento' },
    { value: 'terreno', label: 'Terreno' },
    { value: 'comercial', label: 'Comercial' },
    { value: 'rural', label: 'Rural' }
  ];

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Busca Principal */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Digite a cidade (ex: Londrina)"
              value={filtros.cidade}
              onChange={(e) => setFiltros({ ...filtros, cidade: e.target.value })}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
            />
          </div>

          <select
            value={filtros.estado}
            onChange={(e) => setFiltros({ ...filtros, estado: e.target.value })}
            className="px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
          >
            <option value="">Todos os estados</option>
            {estados.map((estado) => (
              <option key={estado.sigla} value={estado.sigla}>
                {estado.sigla}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setMostrarFiltros(!mostrarFiltros)}
            className="px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-all flex items-center gap-2 font-medium"
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filtros
          </button>

          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all flex items-center gap-2 font-semibold shadow-lg hover:shadow-xl"
          >
            <Search className="w-5 h-5" />
            Buscar
          </button>
        </div>

        {/* Filtros Avançados */}
        {mostrarFiltros && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t-2 border-gray-100 dark:border-gray-700">
            {/* Faixa de Preço */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                <DollarSign className="w-4 h-4" />
                Faixa de Preço
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Mínimo"
                  value={filtros.precoMin || ''}
                  onChange={(e) => setFiltros({ ...filtros, precoMin: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:bg-gray-900 dark:text-white"
                />
                <input
                  type="number"
                  placeholder="Máximo"
                  value={filtros.precoMax || ''}
                  onChange={(e) => setFiltros({ ...filtros, precoMax: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:bg-gray-900 dark:text-white"
                />
              </div>
            </div>

            {/* Tipo de Imóvel */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                <Home className="w-4 h-4" />
                Tipo de Imóvel
              </label>
              <div className="flex flex-wrap gap-2">
                {tiposImovel.map((tipo) => (
                  <button
                    key={tipo.value}
                    type="button"
                    onClick={() => {
                      const tipos = filtros.tipoImovel || [];
                      const novosTipos = tipos.includes(tipo.value)
                        ? tipos.filter((t) => t !== tipo.value)
                        : [...tipos, tipo.value];
                      setFiltros({ ...filtros, tipoImovel: novosTipos });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      filtros.tipoImovel?.includes(tipo.value)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {tipo.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Banco/Leiloeiro */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Banco/Leiloeiro
              </label>
              <select
                multiple
                value={filtros.banco || []}
                onChange={(e) => {
                  const selected = Array.from(e.target.selectedOptions, option => option.value);
                  setFiltros({ ...filtros, banco: selected });
                }}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:bg-gray-900 dark:text-white h-24"
              >
                {bancos.map((banco) => (
                  <option key={banco} value={banco}>
                    {banco}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500">Segure Ctrl/Cmd para selecionar múltiplos</p>
            </div>

            {/* Modalidade de Leilão */}
            <div className="space-y-2 md:col-span-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                <Tag className="w-4 h-4" />
                Modalidade de Leilão
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {modalidades.map((modalidade) => (
                  <button
                    key={modalidade.id}
                    type="button"
                    onClick={() => {
                      const mods = filtros.modalidade || [];
                      const novasMods = mods.includes(modalidade.id)
                        ? mods.filter((m) => m !== modalidade.id)
                        : [...mods, modalidade.id];
                      setFiltros({ ...filtros, modalidade: novasMods });
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-left ${
                      filtros.modalidade?.includes(modalidade.id)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <div className="font-semibold">{modalidade.categoria}</div>
                    <div className="text-[10px] opacity-80 mt-0.5 line-clamp-1">
                      {modalidade.nome}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Tipo de Leilão */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Tipo de Leilão
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const tipos = filtros.tipoLeilao || [];
                    const novosTipos = tipos.includes('judicial')
                      ? tipos.filter((t) => t !== 'judicial')
                      : [...tipos, 'judicial'];
                    setFiltros({ ...filtros, tipoLeilao: novosTipos as TipoLeilao[] });
                  }}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    filtros.tipoLeilao?.includes('judicial')
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  Judicial
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const tipos = filtros.tipoLeilao || [];
                    const novosTipos = tipos.includes('extrajudicial')
                      ? tipos.filter((t) => t !== 'extrajudicial')
                      : [...tipos, 'extrajudicial'];
                    setFiltros({ ...filtros, tipoLeilao: novosTipos as TipoLeilao[] });
                  }}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    filtros.tipoLeilao?.includes('extrajudicial')
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  Extrajudicial
                </button>
              </div>
            </div>

            {/* Situação */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Situação do Imóvel
              </label>
              <div className="flex gap-2">
                {[
                  { value: 'ocupado', label: 'Ocupado' },
                  { value: 'desocupado', label: 'Desocupado' }
                ].map((sit) => (
                  <button
                    key={sit.value}
                    type="button"
                    onClick={() => {
                      const situacoes = filtros.situacao || [];
                      const novasSituacoes = situacoes.includes(sit.value as SituacaoImovel)
                        ? situacoes.filter((s) => s !== sit.value)
                        : [...situacoes, sit.value as SituacaoImovel];
                      setFiltros({ ...filtros, situacao: novasSituacoes });
                    }}
                    className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      filtros.situacao?.includes(sit.value as SituacaoImovel)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {sit.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Data do Leilão */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                <Calendar className="w-4 h-4" />
                Período do Leilão
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  value={filtros.dataLeilaoInicio || ''}
                  onChange={(e) => setFiltros({ ...filtros, dataLeilaoInicio: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:bg-gray-900 dark:text-white"
                />
                <input
                  type="date"
                  value={filtros.dataLeilaoFim || ''}
                  onChange={(e) => setFiltros({ ...filtros, dataLeilaoFim: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:bg-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

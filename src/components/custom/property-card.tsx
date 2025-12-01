'use client';

import Link from 'next/link';
import { MapPin, Calendar, TrendingDown, Home, Bed, Bath, Car, Square, AlertCircle, CheckCircle, Tag } from 'lucide-react';
import { Imovel } from '@/lib/types';
import { getModalidadeById } from '@/lib/modalidades';

interface PropertyCardProps {
  imovel: Imovel;
}

export default function PropertyCard({ imovel }: PropertyCardProps) {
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
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getTipoLabel = (tipo: string) => {
    const labels: Record<string, string> = {
      casa: 'Casa',
      apartamento: 'Apartamento',
      terreno: 'Terreno',
      comercial: 'Comercial',
      rural: 'Rural'
    };
    return labels[tipo] || tipo;
  };

  const getSituacaoColor = (situacao: string) => {
    if (situacao === 'desocupado') return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    if (situacao === 'ocupado') return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  const getSituacaoLabel = (situacao: string) => {
    if (situacao === 'desocupado') return 'Desocupado';
    if (situacao === 'ocupado') return 'Ocupado';
    return 'Não informado';
  };

  const modalidade = imovel.leilao.modalidadeId ? getModalidadeById(imovel.leilao.modalidadeId) : null;

  return (
    <Link href={`/imovel/${imovel.id}`}>
      <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 hover:scale-[1.02]">
        {/* Imagem */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={imovel.imagens[0]}
            alt={imovel.titulo}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Badge de Desconto */}
          <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            -{imovel.valores.percentualDesconto.toFixed(0)}%
          </div>

          {/* Badge de Tipo */}
          <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-gray-800 dark:text-gray-200">
            {getTipoLabel(imovel.tipo)}
          </div>

          {/* Badge de Situação */}
          <div className={`absolute bottom-4 left-4 ${getSituacaoColor(imovel.caracteristicas.situacao)} px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1`}>
            {imovel.caracteristicas.situacao === 'desocupado' ? (
              <CheckCircle className="w-3 h-3" />
            ) : (
              <AlertCircle className="w-3 h-3" />
            )}
            {getSituacaoLabel(imovel.caracteristicas.situacao)}
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-5 space-y-4">
          {/* Título */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {imovel.titulo}
          </h3>

          {/* Localização */}
          <div className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
            <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span className="text-sm">
              {imovel.endereco.bairro}, {imovel.endereco.cidade} - {imovel.endereco.estado}
            </span>
          </div>

          {/* Modalidade */}
          {modalidade && (
            <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <Tag className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-blue-900 dark:text-blue-200">
                  {modalidade.categoria}
                </div>
                <div className="text-xs text-blue-700 dark:text-blue-300 mt-0.5">
                  {modalidade.descricaoCurta}
                </div>
              </div>
            </div>
          )}

          {/* Características */}
          {(imovel.caracteristicas.quartos || imovel.caracteristicas.banheiros || imovel.caracteristicas.vagas) && (
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              {imovel.caracteristicas.quartos && (
                <div className="flex items-center gap-1">
                  <Bed className="w-4 h-4" />
                  <span>{imovel.caracteristicas.quartos}</span>
                </div>
              )}
              {imovel.caracteristicas.banheiros && (
                <div className="flex items-center gap-1">
                  <Bath className="w-4 h-4" />
                  <span>{imovel.caracteristicas.banheiros}</span>
                </div>
              )}
              {imovel.caracteristicas.vagas && (
                <div className="flex items-center gap-1">
                  <Car className="w-4 h-4" />
                  <span>{imovel.caracteristicas.vagas}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Square className="w-4 h-4" />
                <span>{imovel.caracteristicas.area}m²</span>
              </div>
            </div>
          )}

          {/* Valores */}
          <div className="space-y-2 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">Avaliação:</span>
              <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                {formatarMoeda(imovel.valores.avaliacao)}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Lance mínimo:</span>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {formatarMoeda(imovel.valores.minimo)}
              </span>
            </div>
          </div>

          {/* Informações do Leilão */}
          <div className="space-y-2 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Banco:</span>
              <span className="font-semibold text-gray-900 dark:text-white">{imovel.leilao.banco}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>Leilão:</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatarData(imovel.leilao.data)} às {imovel.leilao.hora}
              </span>
            </div>
          </div>

          {/* Botão de Ver Detalhes */}
          <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
            Ver Detalhes e Análise IA
            <TrendingDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Link>
  );
}

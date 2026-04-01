"use client";

import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ModalEstacao from '@/components/ModalEstacao';

export default function PaginaEstacoes() {
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  // Dados iniciais para visualização
  const [estacoes, setEstacoes] = useState([
    { id: 1, nomeEstacao: 'Estação Alpha 01', associacaoCelula: 'Célula de Costura 01' },
    { id: 2, nomeEstacao: 'Estação Beta 05', associacaoCelula: 'Célula de Costura 01' },
    { id: 3, nomeEstacao: 'Estação Finalizadora', associacaoCelula: 'Célula de Acabamento' },
  ]);

  const salvarNovaEstacao = (dadosDoForm: any) => {
    const nova = {
      id: estacoes.length + 1,
      nomeEstacao: dadosDoForm.nomeEstacao,
      associacaoCelula: dadosDoForm.associacaoCelula,
    };
    setEstacoes([...estacoes, nova]);
    setModalAberto(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-8 relative w-full bg-[#09090b] min-h-screen text-zinc-300">
      
      {/* Cabeçalho */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Estações de Trabalho</h1>
          <p className="text-sm text-zinc-400">Gerencie os postos de trabalho e as suas respectivas associações a células de produção.</p>
        </div>
        <button 
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Nova Estação
        </button>
      </div>

      {/* Pesquisa */}
      <div className="flex items-center gap-3 mb-6 bg-[#121214] border border-zinc-800/60 rounded-lg px-4 py-2.5 w-full max-w-sm focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Pesquisar por estação ou célula..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-600"
        />
      </div>

      {/* Tabela de Estações */}
      <div className="w-full overflow-hidden border border-zinc-800/60 rounded-xl bg-[#121214]">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#18181b] text-zinc-400 border-b border-zinc-800/60">
              <tr>
                <th className="px-6 py-4 font-medium">Nome da Estação</th>
                <th className="px-6 py-4 font-medium">Associação de Célula</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {estacoes
                .filter(e => 
                  e.nomeEstacao.toLowerCase().includes(busca.toLowerCase()) || 
                  e.associacaoCelula.toLowerCase().includes(busca.toLowerCase())
                )
                .map((item) => (
                <tr key={item.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{item.nomeEstacao}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2.5 py-1 rounded text-xs font-medium">
                      {item.associacaoCelula}
                    </span>
                  </td>
                </tr>
              ))}
              {estacoes.filter(e => 
                e.nomeEstacao.toLowerCase().includes(busca.toLowerCase()) || 
                e.associacaoCelula.toLowerCase().includes(busca.toLowerCase())
              ).length === 0 && (
                <tr>
                  <td colSpan={2} className="px-6 py-8 text-center text-zinc-500">Nenhuma estação encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Cadastro */}
      <ModalEstacao 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        onSave={salvarNovaEstacao} 
      />

    </main>
  );
}
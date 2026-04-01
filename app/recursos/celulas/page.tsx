"use client";

import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ModalCelula from '@/components/ModalCelula';

export default function PaginaCelulas() {
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  // Mock de dados da tabela
  const [celulas, setCelulas] = useState([
    { id: 1, nome: 'Célula de Costura 01', media: '92%', usuario: 'maria.souza' },
    { id: 2, nome: 'Célula de Acabamento', media: '88%', usuario: 'carlos.mendes' },
    { id: 3, nome: 'Célula de Corte A', media: '95%', usuario: 'ana.pereira' },
  ]);

  const salvarNovaCelula = (dadosDoForm: any) => {
    const nova = {
      id: celulas.length + 1,
      nome: dadosDoForm.nome,
      media: dadosDoForm.media,
      usuario: dadosDoForm.usuario,
    };
    setCelulas([...celulas, nova]);
    setModalAberto(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-8 relative w-full bg-[#09090b] min-h-screen text-zinc-300">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Células de Produção</h1>
          <p className="text-sm text-zinc-400">Gerenciar as células de recursos, eficiência média e usuários vinculados.</p>
        </div>
        <button 
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Nova Célula
        </button>
      </div>

      {/* Busca */}
      <div className="flex items-center gap-3 mb-6 bg-[#121214] border border-zinc-800/60 rounded-lg px-4 py-2.5 w-full max-w-sm focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Pesquisar por célula ou usuário..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-600"
        />
      </div>

      {/* Tabela de Células */}
      <div className="w-full overflow-hidden border border-zinc-800/60 rounded-xl bg-[#121214]">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#18181b] text-zinc-400 border-b border-zinc-800/60">
              <tr>
                <th className="px-6 py-4 font-medium">Nome da Célula</th>
                <th className="px-6 py-4 font-medium w-48">Média de Eficiência</th>
                <th className="px-6 py-4 font-medium w-64">Usuário Responsável</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {celulas
                .filter(c => 
                  c.nome.toLowerCase().includes(busca.toLowerCase()) || 
                  c.usuario.toLowerCase().includes(busca.toLowerCase())
                )
                .map((celula) => (
                <tr key={celula.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{celula.nome}</td>
                  <td className="px-6 py-4 font-mono font-semibold text-emerald-400">
                    <span className="bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded text-xs">
                      {celula.media}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">{celula.usuario}</td>
                </tr>
              ))}
              {celulas.filter(c => c.nome.toLowerCase().includes(busca.toLowerCase()) || c.usuario.toLowerCase().includes(busca.toLowerCase())).length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-zinc-500">Nenhuma célula encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <ModalCelula 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        onSave={salvarNovaCelula} 
      />

    </main>
  );
}
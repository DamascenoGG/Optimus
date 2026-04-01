"use client";

import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ModalTipoProduto from '@/components/ModalTipoProduto';

export default function PaginaTiposProduto() {
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  // Mock de dados da tabela
  const [tipos, setTipos] = useState([
    { id: 1, codigo: 'PT-001', typeName: 'Structural', descricao: 'Componentes de estrutura principal.' },
    { id: 2, codigo: 'PT-002', typeName: 'Fastener', descricao: 'Parafusos e rebites de montagem.' },
    { id: 3, codigo: 'PT-003', typeName: 'Circuit Board', descricao: 'Placas de circuito integrado.' },
  ]);

  const salvarNovoTipo = (dadosDoForm: any) => {
    const novo = {
      id: tipos.length + 1,
      codigo: dadosDoForm.codigo,
      typeName: dadosDoForm.typeName,
      descricao: dadosDoForm.descricao || '-',
    };
    setTipos([...tipos, novo]);
    setModalAberto(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-8 relative w-full bg-[#09090b] min-h-screen text-zinc-300">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Tipos de Produto</h1>
          <p className="text-sm text-zinc-400">Gerenciar e cadastrar novos tipos de produto no sistema.</p>
        </div>
        <button 
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Novo Tipo de Produto
        </button>
      </div>

      {/* Busca (Note que subi ela para colar no header, já que não tem mais abas) */}
      <div className="flex items-center gap-3 mb-6 bg-[#121214] border border-zinc-800/60 rounded-lg px-4 py-2.5 w-full max-w-sm focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Pesquisar tipos..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-600"
        />
      </div>

      {/* Tabela de Tipos */}
      <div className="w-full overflow-hidden border border-zinc-800/60 rounded-xl bg-[#121214]">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#18181b] text-zinc-400 border-b border-zinc-800/60">
              <tr>
                <th className="px-6 py-4 font-medium w-32">Código</th>
                <th className="px-6 py-4 font-medium w-64">Nome do Tipo</th>
                <th className="px-6 py-4 font-medium">Descrição</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {tipos
                .filter(t => t.typeName.toLowerCase().includes(busca.toLowerCase()) || t.codigo.toLowerCase().includes(busca.toLowerCase()))
                .map((tipo) => (
                <tr key={tipo.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-mono text-zinc-300">{tipo.codigo}</td>
                  <td className="px-6 py-4 font-medium text-white">{tipo.typeName}</td>
                  <td className="px-6 py-4 text-zinc-400 truncate max-w-xl">{tipo.descricao}</td>
                </tr>
              ))}
              {tipos.filter(t => t.typeName.toLowerCase().includes(busca.toLowerCase())).length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-zinc-500">Nenhum tipo de produto encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <ModalTipoProduto 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        onSave={salvarNovoTipo} 
      />

    </main>
  );
}
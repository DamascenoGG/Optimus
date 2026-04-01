"use client";

import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ModalTamanhoProduto from '@/components/ModalTamanhoProduto';

export default function PaginaTamanhosProduto() {
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  // Mock de dados da tabela já com contexto de vestuário
  const [tamanhos, setTamanhos] = useState([
    { id: 1, tipo: 'CALÇA', tamanho: '38', descricao: 'Modelagem padrão feminina' },
    { id: 2, tipo: 'CALÇA', tamanho: '40', descricao: 'Modelagem padrão feminina' },
    { id: 3, tipo: 'JAQUETA', tamanho: 'M', descricao: 'Grade unissex' },
    { id: 4, tipo: 'VESTIDO', tamanho: 'Único', descricao: 'Tecido com elastano' },
  ]);

  const salvarNovoTamanho = (dadosDoForm: any) => {
    const novo = {
      id: tamanhos.length + 1,
      tipo: dadosDoForm.tipo,
      tamanho: dadosDoForm.tamanho,
      descricao: dadosDoForm.descricao || '-',
    };
    setTamanhos([...tamanhos, novo]);
    setModalAberto(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-8 relative w-full bg-[#09090b] min-h-screen text-zinc-300">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Tamanhos do Produto</h1>
          <p className="text-sm text-zinc-400">Gerenciar e cadastrar as grades de tamanhos vinculadas aos tipos de produto.</p>
        </div>
        <button 
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Novo Tamanho
        </button>
      </div>

      {/* Busca */}
      <div className="flex items-center gap-3 mb-6 bg-[#121214] border border-zinc-800/60 rounded-lg px-4 py-2.5 w-full max-w-sm focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Pesquisar por tipo ou tamanho..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-600"
        />
      </div>

      {/* Tabela de Tamanhos */}
      <div className="w-full overflow-hidden border border-zinc-800/60 rounded-xl bg-[#121214]">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#18181b] text-zinc-400 border-b border-zinc-800/60">
              <tr>
                <th className="px-6 py-4 font-medium w-48">Tipo de Produto</th>
                <th className="px-6 py-4 font-medium w-32">Tamanho</th>
                <th className="px-6 py-4 font-medium">Descrição</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {tamanhos
                .filter(t => 
                  t.tipo.toLowerCase().includes(busca.toLowerCase()) || 
                  t.tamanho.toLowerCase().includes(busca.toLowerCase())
                )
                .map((item) => (
                <tr key={item.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{item.tipo}</td>
                  <td className="px-6 py-4 font-mono font-semibold text-zinc-200">
                    <span className="bg-zinc-800/50 border border-zinc-700/50 px-2.5 py-1 rounded text-xs">
                      {item.tamanho}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400 truncate max-w-xl">{item.descricao}</td>
                </tr>
              ))}
              {tamanhos.filter(t => t.tipo.toLowerCase().includes(busca.toLowerCase()) || t.tamanho.toLowerCase().includes(busca.toLowerCase())).length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-zinc-500">Nenhum tamanho encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <ModalTamanhoProduto 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        onSave={salvarNovoTamanho} 
      />

    </main>
  );
}
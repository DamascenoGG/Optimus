"use client";

import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ModalProduto from '@/components/ModalProduto'; // Ajuste o caminho se necessário

export default function PaginaProdutos() {
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  const [produtos, setProdutos] = useState([
    { id: 1, cliente: 'Empresa X', produto: 'Peça A', objetivo: 'Venda', op: '1029', data: '10/05/2026', ref: 'REF-01', tipo: 'Final', status: 'Ativo', desc: 'Peça de metal', empresa: 'Matriz', entrega: '15/05/2026', genero: 'N/A' },
    { id: 2, cliente: 'Empresa Y', produto: 'Peça B', objetivo: 'Estoque', op: '1030', data: '11/05/2026', ref: 'REF-02', tipo: 'Insumo', status: 'Pendente', desc: 'Plástico injetado', empresa: 'Filial 1', entrega: '20/05/2026', genero: 'N/A' },
  ]);

  // Função que será chamada pelo Modal quando o usuário clicar em Salvar
  const salvarNovoProduto = (dadosDoForm: any) => {
    const novo = {
      id: produtos.length + 1,
      cliente: dadosDoForm.cliente || 'Novo Cliente',
      produto: dadosDoForm.modelo || 'Novo Produto',
      objetivo: dadosDoForm.objetivo || '-',
      op: dadosDoForm.op || '-',
      data: dadosDoForm.data || '-',
      ref: dadosDoForm.ref || '-',
      tipo: dadosDoForm.tipo || '-',
      status: dadosDoForm.status || 'Pendente',
      desc: dadosDoForm.desc || '-',
      empresa: dadosDoForm.empresa || '-',
      entrega: dadosDoForm.entrega || '-',
      genero: dadosDoForm.genero || '-'
    };

    setProdutos([...produtos, novo]);
    setModalAberto(false);
  };

  return (
    // Removi a div que envolvia a Sidebar e a deixei pronta para ser o "{children}" do layout
    <main className="flex-1 overflow-y-auto p-8 relative w-full bg-[#09090b] min-h-screen text-zinc-300">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Produtos e Layouts</h1>
          <p className="text-sm text-zinc-400">Gerenciar produtos, parâmetros, layouts de produtos e layouts de produção.</p>
        </div>
        <button 
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Novo Produto
        </button>
      </div>

      

      {/* Busca */}
      <div className="flex items-center gap-3 mb-6 bg-[#121214] border border-zinc-800/60 rounded-lg px-4 py-2.5 w-full max-w-sm focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Pesquisar produtos..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-600"
        />
      </div>

      {/* Tabela */}
      <div className="w-full overflow-hidden border border-zinc-800/60 rounded-xl bg-[#121214]">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#18181b] text-zinc-400 border-b border-zinc-800/60">
              <tr>
                {['Cliente', 'Produto', 'Objetivo', 'OP', 'Data Inicial', 'Referência', 'Tipo', 'Status', 'Descrição', 'Empresa', 'Entrega', 'Gênero'].map((header, i) => (
                  <th key={i} className="px-6 py-4 font-medium">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {produtos
                .filter(p => p.produto.toLowerCase().includes(busca.toLowerCase()))
                .map((prod) => (
                <tr key={prod.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-zinc-200">{prod.cliente}</td>
                  <td className="px-6 py-4">{prod.produto}</td>
                  <td className="px-6 py-4 text-zinc-400">{prod.objetivo}</td>
                  <td className="px-6 py-4 font-mono text-xs">{prod.op}</td>
                  <td className="px-6 py-4 text-zinc-400">{prod.data}</td>
                  <td className="px-6 py-4">{prod.ref}</td>
                  <td className="px-6 py-4 text-zinc-400">{prod.tipo}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      prod.status === 'Ativo' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {prod.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400 truncate max-w-[150px]">{prod.desc}</td>
                  <td className="px-6 py-4">{prod.empresa}</td>
                  <td className="px-6 py-4 text-zinc-400">{prod.entrega}</td>
                  <td className="px-6 py-4 text-zinc-400">{prod.genero}</td>
                </tr>
              ))}
              {produtos.filter(p => p.produto.toLowerCase().includes(busca.toLowerCase())).length === 0 && (
                <tr>
                  <td colSpan={12} className="px-6 py-8 text-center text-zinc-500">Nenhum produto encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Renderização do Componente Modal */}
      <ModalProduto 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        onSave={salvarNovoProduto} 
      />

    </main>
  );
}
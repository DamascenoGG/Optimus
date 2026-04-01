"use client";

import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ModalColaborador from '@/components/ModalColaborador';

export default function PaginaColaboradores() {
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  // Mock de dados para a tabela
  const [colaboradores, setColaboradores] = useState([
    { id: 1, nome: 'Maria', sobrenome: 'Silva', cpf: '001.002.003-04', celular: '(11) 98765-4321', empresa: 'PCJ', celula: 'Célula de Costura 01', status: 'Ativo' },
    { id: 2, nome: 'Carlos', sobrenome: 'Mendes', cpf: '010.020.030-40', celular: '(11) 91234-5678', empresa: 'Matriz', celula: 'Célula de Acabamento', status: 'Ativo' },
  ]);

  const salvarNovoColaborador = (dadosDoForm: any) => {
    const novo = {
      id: colaboradores.length + 1,
      nome: dadosDoForm.nome,
      sobrenome: dadosDoForm.sobrenome,
      cpf: dadosDoForm.cpf,
      celular: dadosDoForm.celular || '-',
      empresa: dadosDoForm.empresa,
      celula: dadosDoForm.celula || 'Não Atribuída',
      status: dadosDoForm.demissao ? 'Desligado' : 'Ativo' // Lógica simples para status
    };
    setColaboradores([...colaboradores, novo]);
    setModalAberto(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-8 relative w-full bg-[#09090b] min-h-screen text-zinc-300">
      
      {/* Cabeçalho */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Colaboradores</h1>
          <p className="text-sm text-zinc-400">Gerencie e cadastre os colaboradores, vinculando-os a empresas e células de produção.</p>
        </div>
        <button 
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Novo Colaborador
        </button>
      </div>

      {/* Pesquisa */}
      <div className="flex items-center gap-3 mb-6 bg-[#121214] border border-zinc-800/60 rounded-lg px-4 py-2.5 w-full max-w-sm focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Pesquisar por nome ou CPF..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-600"
        />
      </div>

      {/* Tabela de Colaboradores */}
      <div className="w-full overflow-hidden border border-zinc-800/60 rounded-xl bg-[#121214]">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#18181b] text-zinc-400 border-b border-zinc-800/60">
              <tr>
                <th className="px-6 py-4 font-medium">Nome Completo</th>
                <th className="px-6 py-4 font-medium">CPF</th>
                <th className="px-6 py-4 font-medium">Celular</th>
                <th className="px-6 py-4 font-medium">Empresa</th>
                <th className="px-6 py-4 font-medium">Célula</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {colaboradores
                .filter(c => 
                  `${c.nome} ${c.sobrenome}`.toLowerCase().includes(busca.toLowerCase()) || 
                  c.cpf.includes(busca)
                )
                .map((colab) => (
                <tr key={colab.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{colab.nome} {colab.sobrenome}</td>
                  <td className="px-6 py-4 font-mono text-zinc-400">{colab.cpf}</td>
                  <td className="px-6 py-4 text-zinc-400">{colab.celular}</td>
                  <td className="px-6 py-4 text-zinc-400">{colab.empresa}</td>
                  <td className="px-6 py-4 text-zinc-400">{colab.celula}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      colab.status === 'Ativo' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                    }`}>
                      {colab.status}
                    </span>
                  </td>
                </tr>
              ))}
              {colaboradores.filter(c => `${c.nome} ${c.sobrenome}`.toLowerCase().includes(busca.toLowerCase()) || c.cpf.includes(busca)).length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-zinc-500">Nenhum colaborador encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Cadastro */}
      <ModalColaborador 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        onSave={salvarNovoColaborador} 
      />

    </main>
  );
}
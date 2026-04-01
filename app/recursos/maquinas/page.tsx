"use client";

import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ModalMaquina from '@/components/ModalMaquina';

export default function PaginaMaquinas() {
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  // Dados iniciais para visualização
  const [maquinas, setMaquinas] = useState([
    { id: 1, nomeMaquina: 'MQ-1001 Costura Reta', station: 'Station 01', machineType: 'Industrial Reta', status: 'Ativa' },
    { id: 2, nomeMaquina: 'MQ-1005 Overlock', station: 'Station 03', machineType: 'Industrial Overlock', status: 'Manutenção' },
    { id: 3, nomeMaquina: 'MQ-1012 Botoneira', station: 'Station 02', machineType: 'Especial', status: 'Inativa' },
  ]);

  const salvarNovaMaquina = (dadosDoForm: any) => {
    const nova = {
      id: maquinas.length + 1,
      nomeMaquina: dadosDoForm.nomeMaquina,
      station: dadosDoForm.station,
      machineType: dadosDoForm.machineType,
      status: dadosDoForm.status,
    };
    setMaquinas([...maquinas, nova]);
    setModalAberto(false);
  };

  // Função para retornar a cor correta baseada no status
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Ativa':
        return <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full text-xs font-medium">Ativa</span>;
      case 'Manutenção':
        return <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full text-xs font-medium">Manutenção</span>;
      case 'Inativa':
        return <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full text-xs font-medium">Inativa</span>;
      default:
        return <span className="bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 px-2.5 py-1 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-8 relative w-full bg-[#09090b] min-h-screen text-zinc-300">
      
      {/* Cabeçalho */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Máquinas e Equipamentos</h1>
          <p className="text-sm text-zinc-400">Gerencie as máquinas, seus tipos e acompanhe o status em cada Station.</p>
        </div>
        <button 
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Nova Máquina
        </button>
      </div>

      {/* Pesquisa */}
      <div className="flex items-center gap-3 mb-6 bg-[#121214] border border-zinc-800/60 rounded-lg px-4 py-2.5 w-full max-w-sm focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Pesquisar máquina, tipo ou station..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-600"
        />
      </div>

      {/* Tabela de Máquinas */}
      <div className="w-full overflow-hidden border border-zinc-800/60 rounded-xl bg-[#121214]">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#18181b] text-zinc-400 border-b border-zinc-800/60">
              <tr>
                <th className="px-6 py-4 font-medium">Nome da Máquina</th>
                <th className="px-6 py-4 font-medium">Station</th>
                <th className="px-6 py-4 font-medium">Machine Type</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {maquinas
                .filter(m => 
                  m.nomeMaquina.toLowerCase().includes(busca.toLowerCase()) || 
                  m.station.toLowerCase().includes(busca.toLowerCase()) ||
                  m.machineType.toLowerCase().includes(busca.toLowerCase())
                )
                .map((item) => (
                <tr key={item.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{item.nomeMaquina}</td>
                  <td className="px-6 py-4 text-zinc-400">{item.station}</td>
                  <td className="px-6 py-4 text-zinc-400">{item.machineType}</td>
                  <td className="px-6 py-4">
                    {getStatusBadge(item.status)}
                  </td>
                </tr>
              ))}
              {maquinas.filter(m => 
                m.nomeMaquina.toLowerCase().includes(busca.toLowerCase()) || 
                m.station.toLowerCase().includes(busca.toLowerCase()) ||
                m.machineType.toLowerCase().includes(busca.toLowerCase())
              ).length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-zinc-500">Nenhuma máquina encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Cadastro */}
      <ModalMaquina 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        onSave={salvarNovaMaquina} 
      />

    </main>
  );
}
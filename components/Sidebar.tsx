import React from 'react';
import { Star } from 'lucide-react';
import Link from 'next/link';

const Sidebar = () => {
  return (
    <aside className="w-72 h-screen bg-[#111111] text-zinc-300 flex flex-col font-sans overflow-hidden">
      {/* Header / Logo */}
      <div className="p-6 flex items-center gap-4">
        <div className="bg-[#2563eb] p-2 rounded-lg flex items-center justify-center">
          <Star className="w-6 h-6 text-white" fill="currentColor" />
        </div>
        <div>
          <h1 className="text-zinc-100 font-semibold text-lg leading-tight">Optimus</h1>
          <p className="text-zinc-500 text-sm">MES Platform</p>
        </div>
      </div>

      {/* Navegação Principal */}
      <nav className="flex-1 overflow-y-auto px-4 mt-2 space-y-8 pb-6">
        {/* Item Solto */}
        <div className="px-2">
          <Link href="/" className="text-zinc-100 font-medium hover:text-white transition-colors text-base">
            Painel
          </Link>
        </div>

        {/* Grupo: Produção da Fabrica */}
        <div>
          <div className="flex items-center gap-3 px-2 mb-4 text-zinc-100 cursor-pointer hover:text-white transition-colors">
            <Star className="w-5 h-5" />
            <span className="font-medium text-base">Produção da Fabrica</span>
          </div>
          <ul className="space-y-4 ml-10">
            {['Produtos', 'Tipo de Produtos', 'Recursos', 'Parâmetros de Produção', 'Planejamento', 'Disposição'].map((item) => (
              <li key={item}>
                <Link href={item.toLowerCase().replaceAll(" ","-")} className="block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Grupo: Configuração de Ajustes */}
        <div>
          <div className="flex items-center gap-3 px-2 mb-4 text-zinc-100 cursor-pointer hover:text-white transition-colors">
            <Star className="w-5 h-5" />
            <span className="font-medium text-base">Configuração de Ajustes</span>
          </div>
          <ul className="space-y-4 ml-10">
            {['Inscrições', 'Usuários', 'Integrações', 'Calendário', 'Parâmetros', 'Registros'].map((item) => (
              <li key={item}>
                <Link href="#" className="block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Footer / Status do Sistema */}
      <div className="p-6 mt-auto">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-zinc-400 text-sm font-medium">System Online</span>
        </div>
        <div className="text-zinc-600 text-xs font-medium">
          v1.0.0 — 2026
        </div>
      </div>
    </aside>
  );
};

export default Sidebar
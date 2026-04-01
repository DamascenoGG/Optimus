// app/page.tsx
export default function Home() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Visão Geral do Painel</h2>
      
      <div className="grid grid-cols-3 gap-6">
        {/* Cards de exemplo para preencher o espaço */}
        <div className="bg-[#111111] p-6 rounded-xl border border-zinc-800">
          <p className="text-zinc-400 text-sm">Produção Hoje</p>
          <p className="text-2xl font-bold text-white mt-2">1,204 und</p>
        </div>
        
        <div className="bg-[#111111] p-6 rounded-xl border border-zinc-800">
          <p className="text-zinc-400 text-sm">Eficiência</p>
          <p className="text-2xl font-bold text-emerald-500 mt-2">94.2%</p>
        </div>

        <div className="bg-[#111111] p-6 rounded-xl border border-zinc-800">
          <p className="text-zinc-400 text-sm">Falhas Relatadas</p>
          <p className="text-2xl font-bold text-red-500 mt-2">3</p>
        </div>
      </div>
      
      <div className="mt-8 h-96 bg-[#111111] rounded-xl border border-zinc-800 flex items-center justify-center text-zinc-500">
        Área para gráficos ou tabelas
      </div>
    </div>
  );
}
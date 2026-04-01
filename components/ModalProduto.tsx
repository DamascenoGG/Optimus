"use client";

import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ModalProdutoProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (produto: any) => void;
}

export default function ModalProduto({ isOpen, onClose, onSave }: ModalProdutoProps) {
  const [form, setForm] = useState({
    objetivo: '', dataInicial: '', op: '', referencia: '', 
    tipo: '', meta: '', modelo: '', genero: '', 
    empresa: '', cliente: '', entrega: '', status: '', descricao: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    
    // Limpa o formulário
    setForm({
      objetivo: '', dataInicial: '', op: '', referencia: '', 
      tipo: '', meta: '', modelo: '', genero: '', 
      empresa: '', cliente: '', entrega: '', status: '', descricao: ''
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#18181b] border border-zinc-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col">
        
        {/* Header do Modal */}
        <div className="flex justify-between items-center p-6 border-b border-zinc-800/60">
          <h2 className="text-xl font-bold text-white tracking-wide">New Product</h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formulário com Grid */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[80vh] custom-scrollbar">
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            
            {/* LINHA 1 */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Objetivo*</label>
              <select name="objetivo" value={form.objetivo} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione o objetivo</option>
                <option value="Produção">Produção</option>
                <option value="Produção de terceiros">Produção de terceiros</option>
                <option value="Manutenção">Manutenção</option>
                <option value="Manutenção de terceiros">Manutenção de terceiros</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Data Inicial*</label>
              <input type="date" name="dataInicial" value={form.dataInicial} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 [color-scheme:dark]" />
            </div>

            {/* LINHA 2 */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Op*</label>
              <input type="text" name="op" value={form.op} placeholder="Digite a Op" onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-500" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Referência</label>
              <input type="text" name="referencia" value={form.referencia} placeholder="Digite a referência" onChange={handleInputChange} className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-500" />
            </div>

            {/* LINHA 3 */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Tipo*</label>
              <select name="tipo" value={form.tipo} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione o Tipo</option>
                {['SHORT SAIA', 'COLETE', 'JARDINEIRA', 'MACACAO', 'VESTIDO', 'SALOPET', 'BERMUDA', 'JAQUETA', 'SAIA', 'SHORT', 'CALÇA'].map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Meta*</label>
              <input type="text" name="meta" value={form.meta} placeholder="Digite a meta" onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-500" />
            </div>

            {/* LINHA 4 */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Modelo*</label>
              <select name="modelo" value={form.modelo} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione o modelo</option>
                {[
                  'CARGO COM 2 BOLSOS', 'PLUS SIZE', '3 PENCES MODELADORA', 'MINI SAIA', 'SAIA LONGA', 'BOLSO EMBUTIDO', 
                  'TUNEL', 'WIDE LEG', 'PENCE NO TRASEIRO', 'COS C ELASTICO', 'GIGANTE', 'GIGANTE MODINHA', 
                  'BOLSO FRIZADO', 'MODINHA INTERLOQUE', 'INVERT FECHADEIRA', 'TRAD FECHADEIRA', 'TRAD INTERLOQUE', 
                  'PALA CURVADA', 'CARGO FOLI', 'BOLSO FRENTE', 'QUADRADO', 'BITOLA ESTREITA', 'FRIZADO', 
                  'VISTA C FILIGRANA', 'VIES QUADRADO', 'FORRO QUADRADO', 'VIES FALSO', 'FORRO S COSTURA', 
                  'FORRO C COSTURA', 'FORRO MODINHA', 'FORRO NORMAL', 'BOLSO MODINHA', 'BOLSO C FORRO', 
                  'BOLSO FALSO', 'FRENTE MODINHA', 'FRENTE C DETALHE', 'FRENTE C FORRO', 'FRENTE FALSA', 
                  'INTEIRA', 'MEIA LATERAL', '7 PASS MAQ 1 AGULHA', 'TRAD MAQ 1 AGULHA', 'TRAD MAQ COMUM', 
                  'PASS B LARGA MAQ 2 AG', '7 PASS MAQ 2 AGULHAS', 'TRAD MAQ 2 AGULHAS', 'COS COM ELASTICO', 
                  'MAQUINA RETA', 'GIGANTE TRAD', 'ELASTICO INTERNO'
                ].map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Gênero*</label>
              <select name="genero" value={form.genero} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione o gênero</option>
                <option value="Masculino">Masculino</option>
                <option value="Feminino">Feminino</option>
              </select>
            </div>

            {/* LINHA 5 */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Empresa*</label>
              <select name="empresa" value={form.empresa} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione a empresa</option>
                <option value="PCJ">PCJ</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Cliente</label>
              <select name="cliente" value={form.cliente} onChange={handleInputChange} className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Digite o cliente</option>
                <option value="MENDES">MENDES</option>
                <option value="SAWARY">SAWARY</option>
              </select>
            </div>

            {/* LINHA 6 */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Entrega</label>
              <input type="date" name="entrega" value={form.entrega} onChange={handleInputChange} className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 [color-scheme:dark]" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Status*</label>
              <select name="status" value={form.status} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione o status</option>
                <option value="Andamento">Andamento</option>
                <option value="Finalizado">Finalizado</option>
                <option value="Aberto">Aberto</option>
              </select>
            </div>

            {/* LINHA 7 - FULL WIDTH */}
            <div className="col-span-2 space-y-1.5 mt-2">
              <label className="text-xs font-semibold text-zinc-300">Descrição</label>
              <textarea name="descricao" value={form.descricao} placeholder="Digite uma descrição detalhada..." onChange={handleInputChange} rows={3} className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-3 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none placeholder-zinc-500"></textarea>
            </div>
          </div>

          {/* Footer do Modal */}
          <div className="mt-8 pt-5 border-t border-zinc-800/60 flex justify-start">
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-blue-900/20">
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
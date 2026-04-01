"use client";

import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ModalCelulaProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (celula: any) => void;
}

export default function ModalCelula({ isOpen, onClose, onSave }: ModalCelulaProps) {
  const [form, setForm] = useState({
    nome: '',
    media: '',
    usuario: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    setForm({ nome: '', media: '', usuario: '' }); // Limpa o form após salvar
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#18181b] border border-zinc-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-zinc-800/60">
          <h2 className="text-xl font-bold text-white tracking-wide">Cadastrar Nova Célula</h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Nome da Célula*</label>
              <input 
                type="text" 
                name="nome" 
                value={form.nome} 
                onChange={handleInputChange} 
                placeholder="Ex: Célula de Costura A" 
                required 
                className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" 
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Média de Eficiência*</label>
              <input 
                type="text" 
                name="media" 
                value={form.media} 
                onChange={handleInputChange} 
                placeholder="Ex: 85%" 
                required 
                className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" 
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Usuário Responsável*</label>
              <input 
                type="text" 
                name="usuario" 
                value={form.usuario} 
                onChange={handleInputChange} 
                placeholder="Ex: joao.silva" 
                required 
                className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" 
              />
            </div>

          </div>

          {/* Footer */}
          <div className="mt-8 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              Cancelar
            </button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-blue-900/20">
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
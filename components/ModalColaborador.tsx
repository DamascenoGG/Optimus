"use client";

import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ModalColaboradorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (colaborador: any) => void;
}

export default function ModalColaborador({ isOpen, onClose, onSave }: ModalColaboradorProps) {
  const [form, setForm] = useState({
    cpf: '', rg: '', nome: '', sobrenome: '', dtNascimento: '',
    genero: '', telefone: '', celular: '', estadoCivil: '',
    salario: '', email: '', contratacao: '', demissao: '',
    empresa: '', celula: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    // Limpa o formulário após salvar
    setForm({
      cpf: '', rg: '', nome: '', sobrenome: '', dtNascimento: '',
      genero: '', telefone: '', celular: '', estadoCivil: '',
      salario: '', email: '', contratacao: '', demissao: '',
      empresa: '', celula: ''
    });
  };

  // Mock das listas que você pediu (no futuro virão do Banco de Dados)
  const empresasDisponiveis = ['PCJ', 'Matriz', 'Filial 1', 'MENDES', 'SAWARY'];
  const celulasDisponiveis = ['Célula de Costura 01', 'Célula de Acabamento', 'Célula de Corte A'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#18181b] border border-zinc-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-zinc-800/60">
          <h2 className="text-xl font-bold text-white tracking-wide">New Collaborator</h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formulário em 2 Colunas */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[80vh] custom-scrollbar">
          <div className="grid grid-cols-2 gap-x-6 gap-y-5">
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">CPF*</label>
              <input type="text" name="cpf" value={form.cpf} onChange={handleInputChange} placeholder="000.000.000-00" required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">RG</label>
              <input type="text" name="rg" value={form.rg} onChange={handleInputChange} placeholder="00.000.000-0" className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Nome*</label>
              <input type="text" name="nome" value={form.nome} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Sobrenome*</label>
              <input type="text" name="sobrenome" value={form.sobrenome} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Dt. de nascimento*</label>
              <input type="date" name="dtNascimento" value={form.dtNascimento} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 [color-scheme:dark]" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Gênero*</label>
              <select name="genero" value={form.genero} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione o gênero</option>
                <option value="Masculino">Masculino</option>
                <option value="Feminino">Feminino</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Telefone</label>
              <input type="text" name="telefone" value={form.telefone} onChange={handleInputChange} placeholder="(00) 0000-0000" className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Celular</label>
              <input type="text" name="celular" value={form.celular} onChange={handleInputChange} placeholder="(00) 00000-0000" className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Estado Cívil*</label>
              <select name="estadoCivil" value={form.estadoCivil} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione o estado civíl</option>
                <option value="Casado(a)">Casado(a)</option>
                <option value="Solteiro(a)">Solteiro(a)</option>
                <option value="Separado(a)">Separado(a)</option>
                <option value="Divorciado(a)">Divorciado(a)</option>
                <option value="Viúvo(a)">Viúvo(a)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Salário*</label>
              <input type="text" name="salario" value={form.salario} onChange={handleInputChange} placeholder="0,00" required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" />
            </div>

            <div className="col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">E-mail*</label>
              <input type="email" name="email" value={form.email} onChange={handleInputChange} placeholder="Digite o e-mail" required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-600" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Contratação*</label>
              <input type="date" name="contratacao" value={form.contratacao} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 [color-scheme:dark]" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Demissão</label>
              <input type="date" name="demissao" value={form.demissao} onChange={handleInputChange} className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 [color-scheme:dark]" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Empresa*</label>
              <select name="empresa" value={form.empresa} onChange={handleInputChange} required className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione a empresa</option>
                {empresasDisponiveis.map(emp => (
                  <option key={emp} value={emp}>{emp}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Célula</label>
              <select name="celula" value={form.celula} onChange={handleInputChange} className="w-full bg-[#121214] border border-zinc-700/80 rounded-lg px-3 py-2.5 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="" disabled hidden>Selecione a célula</option>
                {celulasDisponiveis.map(cel => (
                  <option key={cel} value={cel}>{cel}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Footer / Botões */}
          <div className="mt-8 pt-5 border-t border-zinc-800/60 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="bg-[#27272a] hover:bg-[#3f3f46] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-blue-900/20">
              Save Collaborator
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
// types/produto.ts
export interface Produto {
  id: number;
  cliente: string;
  produto: string; // O "Modelo" no form
  objetivo: 'Produção' | 'Produção de terceiros' | 'Manutenção' | 'Manutenção de terceiros';
  op: string;
  dataInicial: string;
  referencia?: string;
  tipo: string;
  status: 'Andamento' | 'Finalizado' | 'Aberto';
  descricao?: string;
  meta: string;
  modelo: string;
  genero: 'Masculino' | 'Feminino';
  entrega: string;
  empresa: string;


  // ... adicione os outros campos aqui
}
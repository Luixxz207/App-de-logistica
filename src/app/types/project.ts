export type ProjectType = 'casa' | 'edificio' | 'projeto-diferente';

export interface Material {
  id: string;
  nome: string;
  quantidade: number;
  unidade: string;
  precoUnitario: number;
  precoTotal: number;
  comprado: boolean;
  instalado: boolean;
  ordemUso: number; // Ordem de uso no cronograma (1, 2, 3...)
  diasParaUso: number; // Em que dia do projeto será usado
  dataCompra?: string; // Data em que foi comprado
  dataInstalacao?: string; // Data em que foi instalado
}

export interface MaterialExtra {
  id: string;
  nome: string;
  quantidade: number;
  unidade: string;
  precoUnitario: number;
  precoTotal: number;
  solicitadoPor: string;
  dataSolicitacao: string;
  aprovado: boolean;
  comprado: boolean;
}

export interface RegistroAtraso {
  id: string;
  materialId: string;
  materialNome: string;
  motivo: 'entrega-atrasada' | 'falta-material' | 'clima' | 'mao-de-obra' | 'outro';
  descricao: string;
  diasAtraso: number;
  dataRegistro: string;
  resolvido: boolean;
  dataResolucao?: string;
}

export interface Project {
  id: string;
  nome: string;
  tipo: ProjectType;
  metrosQuadrados: number;
  dataInicio: string;
  diasEstimados: number;
  metrosPorDia: number;
  materiais: Material[];
  materiaisExtras: MaterialExtra[];
  atrasos: RegistroAtraso[];
}
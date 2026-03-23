export type MotivoAtraso = 'entrega-atrasada' | 'falta-material' | 'clima' | 'mao-de-obra' | 'outro';

export interface RegistroAtraso {
  id: string;
  materialId: string;
  materialNome: string;
  motivo: MotivoAtraso;
  descricao: string;
  diasAtraso: number;
  dataRegistro: string;
  resolvido: boolean;
  dataResolucao?: string;
}

export const motivosAtrasoLabels: Record<MotivoAtraso, string> = {
  'entrega-atrasada': 'Entrega Atrasada',
  'falta-material': 'Falta de Material',
  'clima': 'Clima Desfavorável',
  'mao-de-obra': 'Falta de Mão de Obra',
  'outro': 'Outro Motivo',
};

export const motivosAtrasoColors: Record<MotivoAtraso, string> = {
  'entrega-atrasada': 'bg-orange-100 text-orange-800 border-orange-300',
  'falta-material': 'bg-red-100 text-red-800 border-red-300',
  'clima': 'bg-blue-100 text-blue-800 border-blue-300',
  'mao-de-obra': 'bg-purple-100 text-purple-800 border-purple-300',
  'outro': 'bg-gray-100 text-gray-800 border-gray-300',
};

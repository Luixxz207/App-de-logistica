import { ProjectType, Material } from '../types/project';

interface MaterialBase {
  nome: string;
  quantidadePorM2: number;
  unidade: string;
  precoUnitario: number;
  fase: number; // Fase da obra: 1-Fundação, 2-Estrutura, 3-Alvenaria, 4-Acabamento
}

const materiaisBase: Record<ProjectType, MaterialBase[]> = {
  casa: [
    // Fase 1 - Fundação
    { nome: 'Cimento (saco 50kg)', quantidadePorM2: 0.8, unidade: 'saco', precoUnitario: 35.00, fase: 1 },
    { nome: 'Areia (m³)', quantidadePorM2: 0.05, unidade: 'm³', precoUnitario: 80.00, fase: 1 },
    { nome: 'Brita (m³)', quantidadePorM2: 0.03, unidade: 'm³', precoUnitario: 90.00, fase: 1 },
    // Fase 2 - Estrutura e Alvenaria
    { nome: 'Tijolo (milheiro)', quantidadePorM2: 0.08, unidade: 'milheiro', precoUnitario: 450.00, fase: 2 },
    { nome: 'Cal (saco 20kg)', quantidadePorM2: 0.3, unidade: 'saco', precoUnitario: 18.00, fase: 2 },
    { nome: 'Madeiramento (m)', quantidadePorM2: 0.4, unidade: 'm', precoUnitario: 25.00, fase: 2 },
    // Fase 3 - Cobertura
    { nome: 'Telha Cerâmica', quantidadePorM2: 16, unidade: 'unid', precoUnitario: 2.50, fase: 3 },
    // Fase 4 - Acabamento
    { nome: 'Piso Cerâmico (m²)', quantidadePorM2: 1.1, unidade: 'm²', precoUnitario: 35.00, fase: 4 },
    { nome: 'Tinta Látex (lata 18L)', quantidadePorM2: 0.015, unidade: 'lata', precoUnitario: 180.00, fase: 4 },
    { nome: 'Porta Interna', quantidadePorM2: 0.015, unidade: 'unid', precoUnitario: 350.00, fase: 4 },
  ],
  edificio: [
    // Fase 1 - Fundação
    { nome: 'Cimento (saco 50kg)', quantidadePorM2: 1.2, unidade: 'saco', precoUnitario: 35.00, fase: 1 },
    { nome: 'Areia (m³)', quantidadePorM2: 0.08, unidade: 'm³', precoUnitario: 80.00, fase: 1 },
    { nome: 'Brita (m³)', quantidadePorM2: 0.05, unidade: 'm³', precoUnitario: 90.00, fase: 1 },
    { nome: 'Ferro (kg)', quantidadePorM2: 8, unidade: 'kg', precoUnitario: 6.50, fase: 1 },
    // Fase 2 - Estrutura
    { nome: 'Bloco de Concreto', quantidadePorM2: 12.5, unidade: 'unid', precoUnitario: 3.20, fase: 2 },
    { nome: 'Revestimento Externo (m²)', quantidadePorM2: 0.4, unidade: 'm²', precoUnitario: 45.00, fase: 2 },
    // Fase 3 - Infraestrutura
    { nome: 'Elevador', quantidadePorM2: 0.001, unidade: 'unid', precoUnitario: 80000.00, fase: 3 },
    // Fase 4 - Acabamento
    { nome: 'Piso Porcelanato (m²)', quantidadePorM2: 1.1, unidade: 'm²', precoUnitario: 65.00, fase: 4 },
    { nome: 'Vidro Temperado (m²)', quantidadePorM2: 0.3, unidade: 'm²', precoUnitario: 280.00, fase: 4 },
    { nome: 'Esquadria de Alumínio (m)', quantidadePorM2: 0.5, unidade: 'm', precoUnitario: 150.00, fase: 4 },
  ],
  'projeto-diferente': [
    // Fase 1 - Fundação
    { nome: 'Cimento (saco 50kg)', quantidadePorM2: 1.0, unidade: 'saco', precoUnitario: 35.00, fase: 1 },
    { nome: 'Areia (m³)', quantidadePorM2: 0.06, unidade: 'm³', precoUnitario: 80.00, fase: 1 },
    { nome: 'Brita (m³)', quantidadePorM2: 0.04, unidade: 'm³', precoUnitario: 90.00, fase: 1 },
    { nome: 'Ferro (kg)', quantidadePorM2: 5, unidade: 'kg', precoUnitario: 6.50, fase: 1 },
    // Fase 2 - Estrutura
    { nome: 'Bloco Estrutural', quantidadePorM2: 12, unidade: 'unid', precoUnitario: 4.00, fase: 2 },
    { nome: 'Estrutura Metálica (kg)', quantidadePorM2: 3, unidade: 'kg', precoUnitario: 12.00, fase: 2 },
    // Fase 4 - Acabamento
    { nome: 'Revestimento Especial (m²)', quantidadePorM2: 0.8, unidade: 'm²', precoUnitario: 85.00, fase: 4 },
    { nome: 'Material Customizado', quantidadePorM2: 1, unidade: 'm²', precoUnitario: 120.00, fase: 4 },
  ],
};

export function calcularMateriais(tipo: ProjectType, metrosQuadrados: number, diasEstimados: number): Material[] {
  const materiais = materiaisBase[tipo];
  
  // Calcular dias por fase (distribuição aproximada)
  const diasPorFase = diasEstimados / 4;
  
  return materiais.map((material, index) => {
    const quantidade = Math.ceil(material.quantidadePorM2 * metrosQuadrados * 10) / 10;
    const precoTotal = quantidade * material.precoUnitario;
    
    // Calcular em que dia aproximadamente o material será usado
    const diasParaUso = Math.floor((material.fase - 1) * diasPorFase) + Math.floor(Math.random() * diasPorFase);
    
    return {
      id: `${tipo}-${index}`,
      nome: material.nome,
      quantidade,
      unidade: material.unidade,
      precoUnitario: material.precoUnitario,
      precoTotal,
      comprado: false,
      instalado: false,
      ordemUso: material.fase * 10 + index,
      diasParaUso: Math.max(1, diasParaUso),
    };
  }).sort((a, b) => a.ordemUso - b.ordemUso);
}
import { Project, Material, RegistroAtraso } from '../types/project';

export interface AlertaAtraso {
  material: Material;
  diasAtraso: number;
  sugestaoMotivo: 'entrega-atrasada' | 'falta-material' | 'clima' | 'mao-de-obra';
}

/**
 * Detecta materiais atrasados baseado no cronograma
 */
export function detectarMateriaisAtrasados(project: Project): AlertaAtraso[] {
  const dataInicio = new Date(project.dataInicio);
  const hoje = new Date();
  const diasDecorridos = Math.floor((hoje.getTime() - dataInicio.getTime()) / (1000 * 60 * 60 * 24));
  
  const materiaisAtrasados: AlertaAtraso[] = [];
  
  project.materiais.forEach((material) => {
    // Se o material deveria ter sido usado mas ainda não foi instalado
    if (diasDecorridos >= material.diasParaUso && !material.instalado) {
      const diasAtraso = diasDecorridos - material.diasParaUso;
      
      // Sugerir motivo baseado no status do material
      let sugestaoMotivo: AlertaAtraso['sugestaoMotivo'] = 'falta-material';
      
      if (!material.comprado) {
        sugestaoMotivo = 'entrega-atrasada';
      } else if (material.comprado && !material.instalado) {
        sugestaoMotivo = 'mao-de-obra';
      }
      
      materiaisAtrasados.push({
        material,
        diasAtraso,
        sugestaoMotivo,
      });
    }
  });
  
  return materiaisAtrasados.sort((a, b) => b.diasAtraso - a.diasAtraso);
}

/**
 * Verifica se há atrasos não resolvidos
 */
export function temAtrasosAtivos(project: Project): boolean {
  return project.atrasos.some(atraso => !atraso.resolvido);
}

/**
 * Calcula o impacto total dos atrasos no cronograma
 */
export function calcularImpactoAtrasos(project: Project): {
  diasTotaisAtraso: number;
  novaPrevisaoConclusao: Date;
  materiaisAtrasados: number;
} {
  const atrasosAtivos = project.atrasos.filter(a => !a.resolvido);
  const diasTotaisAtraso = atrasosAtivos.reduce((acc, a) => Math.max(acc, a.diasAtraso), 0);
  
  const dataInicio = new Date(project.dataInicio);
  const novaPrevisaoConclusao = new Date(dataInicio);
  novaPrevisaoConclusao.setDate(novaPrevisaoConclusao.getDate() + project.diasEstimados + diasTotaisAtraso);
  
  const materiaisAtrasadosSet = new Set(atrasosAtivos.map(a => a.materialId));
  
  return {
    diasTotaisAtraso,
    novaPrevisaoConclusao,
    materiaisAtrasados: materiaisAtrasadosSet.size,
  };
}

/**
 * Gera estatísticas sobre os atrasos
 */
export function gerarEstatisticasAtrasos(project: Project) {
  const totalAtrasos = project.atrasos.length;
  const atrasosResolvidos = project.atrasos.filter(a => a.resolvido).length;
  const atrasosAtivos = totalAtrasos - atrasosResolvidos;
  
  const motivosCount: Record<string, number> = {};
  project.atrasos.forEach(atraso => {
    motivosCount[atraso.motivo] = (motivosCount[atraso.motivo] || 0) + 1;
  });
  
  const motivoPrincipal = Object.entries(motivosCount)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || null;
  
  return {
    totalAtrasos,
    atrasosResolvidos,
    atrasosAtivos,
    motivosCount,
    motivoPrincipal,
  };
}

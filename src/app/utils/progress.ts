import { Project } from '../types/project';

export function calcularProgressoAutomatico(project: Project): number {
  const dataInicio = new Date(project.dataInicio);
  const hoje = new Date();
  const diasDecorridos = Math.floor((hoje.getTime() - dataInicio.getTime()) / (1000 * 60 * 60 * 24));
  
  // Progresso baseado em dias
  const progressoTemporal = Math.min(Math.round((diasDecorridos / project.diasEstimados) * 100), 100);
  
  // Progresso baseado em materiais instalados
  const totalMateriais = project.materiais.length;
  const materiaisInstalados = project.materiais.filter(m => m.instalado).length;
  const progressoMateriais = totalMateriais > 0 ? Math.round((materiaisInstalados / totalMateriais) * 100) : 0;
  
  // Progresso combinado (média ponderada: 60% materiais, 40% tempo)
  return Math.round(progressoMateriais * 0.6 + progressoTemporal * 0.4);
}

export function calcularDiasDecorridos(dataInicio: string): number {
  const inicio = new Date(dataInicio);
  const hoje = new Date();
  return Math.floor((hoje.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24));
}

export function calcularCustoTotal(project: Project): number {
  const custoMateriais = project.materiais.reduce((acc, m) => acc + m.precoTotal, 0);
  const custoExtras = project.materiaisExtras
    .filter(m => m.aprovado)
    .reduce((acc, m) => acc + m.precoTotal, 0);
  return custoMateriais + custoExtras;
}

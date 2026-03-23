import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Package, DollarSign, TrendingUp, Users, Calendar, Clock, CheckCircle, XCircle, AlertTriangle, Edit } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Project } from '../types/project';
import { detectarMateriaisAtrasados } from '../utils/atrasos';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'materiais' | 'cronograma' | 'extras' | 'grafico'>('materiais');

  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      const projects: Project[] = JSON.parse(savedProjects);
      const foundProject = projects.find(p => p.id === id);
      if (foundProject) {
        setProject(foundProject);
      }
    }
  }, [id]);

  const toggleComprado = (materialId: string) => {
    if (!project) return;

    const material = project.materiais.find(m => m.id === materialId);
    const updatedProject = {
      ...project,
      materiais: project.materiais.map(m =>
        m.id === materialId ? { 
          ...m, 
          comprado: !m.comprado,
          dataCompra: !m.comprado ? new Date().toISOString() : undefined
        } : m
      ),
    };

    updateProject(updatedProject);
  };

  const toggleInstalado = (materialId: string) => {
    if (!project) return;

    const material = project.materiais.find(m => m.id === materialId);
    if (!material?.comprado && !material?.instalado) {
      // Auto-marca como comprado se não estiver
      const updatedProject = {
        ...project,
        materiais: project.materiais.map(m =>
          m.id === materialId ? { 
            ...m, 
            comprado: true, 
            instalado: true,
            dataCompra: new Date().toISOString(),
            dataInstalacao: new Date().toISOString()
          } : m
        ),
      };
      updateProject(updatedProject);
    } else {
      const updatedProject = {
        ...project,
        materiais: project.materiais.map(m =>
          m.id === materialId ? { 
            ...m, 
            instalado: !m.instalado,
            dataInstalacao: !m.instalado ? new Date().toISOString() : undefined
          } : m
        ),
      };
      updateProject(updatedProject);
    }
  };

  const toggleAprovarExtra = (materialId: string) => {
    if (!project) return;

    const updatedProject = {
      ...project,
      materiaisExtras: project.materiaisExtras.map(m =>
        m.id === materialId ? { ...m, aprovado: !m.aprovado } : m
      ),
    };

    updateProject(updatedProject);
  };

  const toggleCompradoExtra = (materialId: string) => {
    if (!project) return;

    const updatedProject = {
      ...project,
      materiaisExtras: project.materiaisExtras.map(m =>
        m.id === materialId ? { ...m, comprado: !m.comprado } : m
      ),
    };

    updateProject(updatedProject);
  };

  const updateProject = (updatedProject: Project) => {
    setProject(updatedProject);

    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      const projects: Project[] = JSON.parse(savedProjects);
      const updatedProjects = projects.map(p =>
        p.id === updatedProject.id ? updatedProject : p
      );
      localStorage.setItem('projects', JSON.stringify(updatedProjects));
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Projeto não encontrado</p>
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:underline"
          >
            Voltar para início
          </button>
        </div>
      </div>
    );
  }

  // Cálculos de custos
  const custoTotalMateriais = project.materiais.reduce((acc, m) => acc + m.precoTotal, 0);
  const custoTotalExtras = project.materiaisExtras
    .filter(m => m.aprovado)
    .reduce((acc, m) => acc + m.precoTotal, 0);
  const custoTotal = custoTotalMateriais + custoTotalExtras;

  const custoComprado = project.materiais
    .filter(m => m.comprado)
    .reduce((acc, m) => acc + m.precoTotal, 0) +
    project.materiaisExtras
      .filter(m => m.comprado)
      .reduce((acc, m) => acc + m.precoTotal, 0);

  const custoInstalado = project.materiais
    .filter(m => m.instalado)
    .reduce((acc, m) => acc + m.precoTotal, 0);

  // Cálculos de progresso
  const totalMateriais = project.materiais.length;
  const materiaisComprados = project.materiais.filter(m => m.comprado).length;
  const materiaisInstalados = project.materiais.filter(m => m.instalado).length;

  // Progresso baseado em dias
  const dataInicio = new Date(project.dataInicio);
  const hoje = new Date();
  const diasDecorridos = Math.floor((hoje.getTime() - dataInicio.getTime()) / (1000 * 60 * 60 * 24));
  const progressoTemporal = Math.min(Math.round((diasDecorridos / project.diasEstimados) * 100), 100);
  
  // Progresso baseado em materiais
  const progressoMateriais = Math.round((materiaisInstalados / totalMateriais) * 100);

  // Progresso combinado (média ponderada: 60% materiais, 40% tempo)
  const progressoPercentual = Math.round(progressoMateriais * 0.6 + progressoTemporal * 0.4);

  // Dados para o gráfico
  const chartData = [
    { name: 'Concluído', value: materiaisInstalados, color: '#10b981' },
    { name: 'Comprado', value: materiaisComprados - materiaisInstalados, color: '#3b82f6' },
    { name: 'Pendente', value: totalMateriais - materiaisComprados, color: '#e5e7eb' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pb-6">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900">{project.nome}</h1>
              <p className="text-sm text-gray-600">{project.metrosQuadrados}m² • {project.metrosPorDia}m²/dia</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => navigate(`/atrasos/${id}`)}
                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors relative"
              >
                <AlertTriangle className="w-5 h-5" />
                {detectarMateriaisAtrasados(project).length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {detectarMateriaisAtrasados(project).length}
                  </span>
                )}
              </button>
              <button
                onClick={() => navigate(`/funcionarios/${id}`)}
                className="p-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition-colors"
              >
                <Users className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-4 text-white mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Progresso Geral</span>
              <span className="text-2xl font-bold">{progressoPercentual}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-white h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressoPercentual}%` }}
              />
            </div>
            <div className="flex justify-between text-xs mt-3 opacity-90">
              <span><Calendar className="w-3 h-3 inline mr-1" />{diasDecorridos} de {project.diasEstimados} dias</span>
              <span><Package className="w-3 h-3 inline mr-1" />{materiaisInstalados}/{totalMateriais} materiais</span>
            </div>
          </div>

          {/* Timeline Info */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-blue-50 rounded-lg p-2">
              <div className="text-xs text-gray-600 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Progresso Temporal
              </div>
              <div className="text-lg font-bold text-blue-600">{progressoTemporal}%</div>
            </div>
            <div className="bg-green-50 rounded-lg p-2">
              <div className="text-xs text-gray-600 flex items-center gap-1">
                <Package className="w-3 h-3" />
                Progresso Materiais
              </div>
              <div className="text-lg font-bold text-green-600">{progressoMateriais}%</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-lg mx-auto px-4">
          <div className="flex gap-1 border-b overflow-x-auto">
            <button
              onClick={() => setActiveTab('materiais')}
              className={`px-3 py-3 font-medium transition-colors whitespace-nowrap text-sm ${
                activeTab === 'materiais'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Materiais
            </button>
            <button
              onClick={() => setActiveTab('cronograma')}
              className={`px-3 py-3 font-medium transition-colors whitespace-nowrap text-sm ${
                activeTab === 'cronograma'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Cronograma
            </button>
            <button
              onClick={() => setActiveTab('extras')}
              className={`px-3 py-3 font-medium transition-colors whitespace-nowrap text-sm relative ${
                activeTab === 'extras'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Extras
              {project.materiaisExtras.filter(m => !m.aprovado).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {project.materiaisExtras.filter(m => !m.aprovado).length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('grafico')}
              className={`px-3 py-3 font-medium transition-colors whitespace-nowrap text-sm ${
                activeTab === 'grafico'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Gráficos
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 mt-6">
        {activeTab === 'materiais' ? (
          <>
            {/* Manage Materials Button */}
            <div className="mb-4">
              <button
                onClick={() => navigate(`/materiais/${id}`)}
                className="w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                <Edit className="w-5 h-5" />
                Gerenciar Materiais
              </button>
            </div>

            {/* Cost Summary */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-white rounded-lg shadow-sm p-3">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="w-4 h-4 text-gray-600" />
                  <span className="text-xs text-gray-600">Total</span>
                </div>
                <p className="font-semibold text-gray-900 text-sm">
                  R$ {(custoTotal / 1000).toFixed(1)}k
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Package className="w-4 h-4 text-blue-600" />
                  <span className="text-xs text-gray-600">Comprado</span>
                </div>
                <p className="font-semibold text-blue-600 text-sm">
                  R$ {(custoComprado / 1000).toFixed(1)}k
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-3">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-600">Instalado</span>
                </div>
                <p className="font-semibold text-green-600 text-sm">
                  R$ {(custoInstalado / 1000).toFixed(1)}k
                </p>
              </div>
            </div>

            {/* Materials List */}
            <div className="space-y-3">
              {project.materiais.map((material) => (
                <div
                  key={material.id}
                  className="bg-white rounded-lg shadow-sm p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{material.nome}</h3>
                      <p className="text-sm text-gray-600">
                        {material.quantidade} {material.unidade} × R$ {material.precoUnitario.toFixed(2)}
                      </p>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        R$ {material.precoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                      
                      {/* Datas de Compra e Instalação */}
                      {(material.dataCompra || material.dataInstalacao) && (
                        <div className="mt-2 space-y-1">
                          {material.dataCompra && (
                            <p className="text-xs text-blue-600 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Comprado: {new Date(material.dataCompra).toLocaleDateString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          )}
                          {material.dataInstalacao && (
                            <p className="text-xs text-green-600 flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              Instalado: {new Date(material.dataInstalacao).toLocaleDateString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleComprado(material.id)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        material.comprado
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {material.comprado ? '✓ Comprado' : 'Marcar Comprado'}
                    </button>
                    <button
                      onClick={() => toggleInstalado(material.id)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        material.instalado
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {material.instalado ? '✓ Instalado' : 'Marcar Instalado'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : activeTab === 'cronograma' ? (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Ordem de Uso dos Materiais</h3>
              <p className="text-sm text-gray-600 mb-4">
                Materiais organizados pela sequência de uso na obra
              </p>
            </div>

            <div className="space-y-3">
              {project.materiais.map((material, index) => {
                const diaAtual = diasDecorridos;
                const deveTerSidoUsado = diaAtual >= material.diasParaUso;
                const fase = Math.floor(material.ordemUso / 10);
                const faseNome = ['', 'Fundação', 'Estrutura', 'Cobertura/Infraestrutura', 'Acabamento'][fase] || 'Outros';

                return (
                  <div
                    key={material.id}
                    className={`bg-white rounded-lg shadow-sm p-4 border-l-4 ${
                      material.instalado
                        ? 'border-green-500'
                        : deveTerSidoUsado
                        ? 'border-yellow-500'
                        : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-center">
                        <div className="text-xs text-gray-500">Dia</div>
                        <div className="text-lg font-bold text-gray-900">{material.diasParaUso}</div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">{faseNome}</span>
                          {material.instalado && (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          )}
                        </div>
                        <h3 className="font-medium text-gray-900">{material.nome}</h3>
                        <p className="text-sm text-gray-600">
                          {material.quantidade} {material.unidade}
                        </p>
                        {deveTerSidoUsado && !material.instalado && (
                          <p className="text-xs text-yellow-600 mt-1">
                            ⚠️ Deveria ter sido usado
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : activeTab === 'extras' ? (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Materiais Extras Solicitados</h3>
              <p className="text-sm text-gray-600">
                Materiais adicionais requisitados pela equipe
              </p>
              {custoTotalExtras > 0 && (
                <p className="text-sm font-medium text-orange-600 mt-2">
                  Custo adicional: R$ {custoTotalExtras.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              )}
            </div>

            {project.materiaisExtras.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <Package className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600">Nenhum material extra solicitado</p>
              </div>
            ) : (
              <div className="space-y-3">
                {project.materiaisExtras.map((material) => (
                  <div
                    key={material.id}
                    className={`bg-white rounded-lg shadow-sm p-4 border-l-4 ${
                      material.aprovado
                        ? 'border-green-500'
                        : 'border-yellow-500'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{material.nome}</h3>
                        <p className="text-sm text-gray-600">
                          {material.quantidade} {material.unidade} × R$ {material.precoUnitario.toFixed(2)}
                        </p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">
                          R$ {material.precoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          Solicitado por: {material.solicitadoPor}
                        </p>
                        <p className="text-xs text-gray-500">
                          Em: {new Date(material.dataSolicitacao).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {!material.aprovado ? (
                        <button
                          onClick={() => toggleAprovarExtra(material.id)}
                          className="flex-1 py-2 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Aprovar
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() => toggleAprovarExtra(material.id)}
                            className="flex-1 py-2 rounded-lg text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors flex items-center justify-center gap-2"
                          >
                            <XCircle className="w-4 h-4" />
                            Cancelar Aprovação
                          </button>
                          <button
                            onClick={() => toggleCompradoExtra(material.id)}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                              material.comprado
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {material.comprado ? '✓ Comprado' : 'Marcar Comprado'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Pie Chart */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Status dos Materiais</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {materiaisComprados}
                </div>
                <div className="text-sm text-gray-600">Materiais Comprados</div>
                <div className="text-xs text-gray-500 mt-1">
                  {Math.round((materiaisComprados / totalMateriais) * 100)}% do total
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {materiaisInstalados}
                </div>
                <div className="text-sm text-gray-600">Materiais Instalados</div>
                <div className="text-xs text-gray-500 mt-1">
                  {progressoMateriais}% do total
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  R$ {(custoTotal / 1000).toFixed(1)}k
                </div>
                <div className="text-sm text-gray-600">Custo Total</div>
                <div className="text-xs text-gray-500 mt-1">
                  {project.metrosQuadrados}m²
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-3xl font-bold text-orange-600 mb-1">
                  {project.diasEstimados - diasDecorridos}
                </div>
                <div className="text-sm text-gray-600">Dias Restantes</div>
                <div className="text-xs text-gray-500 mt-1">
                  de {project.diasEstimados} dias
                </div>
              </div>
            </div>

            {/* Progress Breakdown */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Detalhamento do Progresso</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Progresso Temporal</span>
                    <span className="font-medium text-blue-600">{progressoTemporal}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${progressoTemporal}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Materiais Instalados</span>
                    <span className="font-medium text-green-600">{progressoMateriais}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${progressoMateriais}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Materiais Comprados</span>
                    <span className="font-medium text-purple-600">
                      {Math.round((materiaisComprados / totalMateriais) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: `${(materiaisComprados / totalMateriais) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Custo Executado</span>
                    <span className="font-medium text-orange-600">
                      {Math.round((custoInstalado / custoTotal) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-600 h-2 rounded-full"
                      style={{ width: `${(custoInstalado / custoTotal) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
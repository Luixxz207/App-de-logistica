import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, AlertTriangle, Plus, CheckCircle } from 'lucide-react';
import { Project, RegistroAtraso } from '../types/project';
import { detectarMateriaisAtrasados, calcularImpactoAtrasos, gerarEstatisticasAtrasos } from '../utils/atrasos';
import { motivosAtrasoLabels, motivosAtrasoColors, MotivoAtraso } from '../types/atraso';

export default function DelaysManagement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedMaterialId, setSelectedMaterialId] = useState('');
  const [motivo, setMotivo] = useState<MotivoAtraso>('falta-material');
  const [descricao, setDescricao] = useState('');
  const [diasAtraso, setDiasAtraso] = useState('');

  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      const projects: Project[] = JSON.parse(savedProjects);
      const foundProject = projects.find(p => p.id === id);
      if (foundProject) {
        // Garantir que o array de atrasos existe
        if (!foundProject.atrasos) {
          foundProject.atrasos = [];
        }
        setProject(foundProject);
      }
    }
  }, [id]);

  const handleRegistrarAtraso = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !selectedMaterialId) return;

    const material = project.materiais.find(m => m.id === selectedMaterialId);
    if (!material) return;

    const novoAtraso: RegistroAtraso = {
      id: `atraso-${Date.now()}`,
      materialId: material.id,
      materialNome: material.nome,
      motivo,
      descricao,
      diasAtraso: parseInt(diasAtraso),
      dataRegistro: new Date().toISOString(),
      resolvido: false,
    };

    const updatedProject = {
      ...project,
      atrasos: [...project.atrasos, novoAtraso],
    };

    updateProject(updatedProject);
    setShowForm(false);
    setSelectedMaterialId('');
    setDescricao('');
    setDiasAtraso('');
  };

  const toggleResolverAtraso = (atrasoId: string) => {
    if (!project) return;

    const updatedProject = {
      ...project,
      atrasos: project.atrasos.map(a =>
        a.id === atrasoId
          ? {
              ...a,
              resolvido: !a.resolvido,
              dataResolucao: !a.resolvido ? new Date().toISOString() : undefined,
            }
          : a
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
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Projeto não encontrado</p>
          <button onClick={() => navigate('/')} className="text-red-600 hover:underline">
            Voltar para início
          </button>
        </div>
      </div>
    );
  }

  const materiaisAtrasados = detectarMateriaisAtrasados(project);
  const impacto = calcularImpactoAtrasos(project);
  const estatisticas = gerarEstatisticasAtrasos(project);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 pb-6">
      {/* Header */}
      <div className="bg-red-600 text-white shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/obra/${id}`)}
              className="p-2 hover:bg-red-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-bold">Gestão de Atrasos</h1>
              <p className="text-sm opacity-90">{project.nome}</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Alert Cards */}
        {materiaisAtrasados.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-900">
                  {materiaisAtrasados.length} Material(is) Atrasado(s) Detectado(s)
                </h3>
                <p className="text-sm text-yellow-800 mt-1">
                  Materiais que deveriam ter sido usados mas ainda não foram instalados
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Impact Summary */}
        {impacto.diasTotaisAtraso > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Impacto no Cronograma</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-red-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-red-600">{impacto.diasTotaisAtraso}</div>
                <div className="text-xs text-gray-600">Dias de Atraso</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-orange-600">{impacto.materiaisAtrasados}</div>
                <div className="text-xs text-gray-600">Materiais Afetados</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-3">
              Nova previsão: {impacto.novaPrevisaoConclusao.toLocaleDateString('pt-BR')}
            </p>
          </div>
        )}

        {/* Statistics */}
        {estatisticas.totalAtrasos > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Estatísticas</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total de Atrasos:</span>
                <span className="font-medium">{estatisticas.totalAtrasos}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Resolvidos:</span>
                <span className="font-medium text-green-600">{estatisticas.atrasosResolvidos}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Ativos:</span>
                <span className="font-medium text-red-600">{estatisticas.atrasosAtivos}</span>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Registrar Atraso</h3>
            <form onSubmit={handleRegistrarAtraso} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
                <select
                  value={selectedMaterialId}
                  onChange={(e) => setSelectedMaterialId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                  required
                >
                  <option value="">Selecione um material</option>
                  {project.materiais.map((material) => (
                    <option key={material.id} value={material.id}>
                      {material.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Motivo do Atraso</label>
                <select
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value as MotivoAtraso)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                  required
                >
                  {Object.entries(motivosAtrasoLabels).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dias de Atraso</label>
                <input
                  type="number"
                  value={diasAtraso}
                  onChange={(e) => setDiasAtraso(e.target.value)}
                  placeholder="Ex: 5"
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Descreva o motivo do atraso..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition-colors"
                >
                  Registrar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Auto-detected Delays */}
        {materiaisAtrasados.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Atrasos Detectados Automaticamente</h3>
            <div className="space-y-3">
              {materiaisAtrasados.map(({ material, diasAtraso, sugestaoMotivo }) => (
                <div
                  key={material.id}
                  className="border border-yellow-200 bg-yellow-50 rounded-lg p-3"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">{material.nome}</h4>
                    <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                      {diasAtraso} dias
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    Deveria ter sido usado no dia {material.diasParaUso}
                  </p>
                  <p className="text-xs text-yellow-800">
                    Sugestão: {motivosAtrasoLabels[sugestaoMotivo]}
                  </p>
                  <button
                    onClick={() => {
                      setSelectedMaterialId(material.id);
                      setMotivo(sugestaoMotivo);
                      setDiasAtraso(diasAtraso.toString());
                      setShowForm(true);
                    }}
                    className="mt-2 text-xs text-red-600 hover:underline"
                  >
                    Registrar este atraso →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Registered Delays */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Atrasos Registrados</h3>
          
          {project.atrasos.length === 0 ? (
            <p className="text-sm text-gray-600 text-center py-4">
              Nenhum atraso registrado ainda
            </p>
          ) : (
            <div className="space-y-3">
              {project.atrasos
                .sort((a, b) => new Date(b.dataRegistro).getTime() - new Date(a.dataRegistro).getTime())
                .map((atraso) => (
                  <div
                    key={atraso.id}
                    className={`border rounded-lg p-4 ${
                      atraso.resolvido ? 'border-gray-200 bg-gray-50' : 'border-red-200'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{atraso.materialNome}</h4>
                        <span
                          className={`inline-block text-xs px-2 py-1 rounded border mt-1 ${
                            motivosAtrasoColors[atraso.motivo]
                          }`}
                        >
                          {motivosAtrasoLabels[atraso.motivo]}
                        </span>
                      </div>
                      <span className="text-lg font-bold text-red-600">{atraso.diasAtraso}d</span>
                    </div>

                    <p className="text-sm text-gray-600 mb-2">{atraso.descricao}</p>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>Registrado em: {new Date(atraso.dataRegistro).toLocaleDateString('pt-BR')}</span>
                      {atraso.resolvido && atraso.dataResolucao && (
                        <span className="text-green-600">
                          Resolvido em: {new Date(atraso.dataResolucao).toLocaleDateString('pt-BR')}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleResolverAtraso(atraso.id)}
                      className={`w-full py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                        atraso.resolvido
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          : 'bg-green-600 text-white hover:bg-green-700'
                      }`}
                    >
                      {atraso.resolvido ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Resolvido
                        </>
                      ) : (
                        'Marcar como Resolvido'
                      )}
                    </button>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Plus, Trash2, Edit2, Save, X, Clock, CheckCircle } from 'lucide-react';
import { Project, Material } from '../types/project';

interface MaterialForm {
  nome: string;
  quantidade: string;
  unidade: string;
  precoUnitario: string;
  quantidadePorM2: string;
  fase: string;
}

export default function MaterialsManager() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MaterialForm>({
    nome: '',
    quantidade: '',
    unidade: 'unid',
    precoUnitario: '',
    quantidadePorM2: '',
    fase: '1',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;

    const quantidade = parseFloat(form.quantidade);
    const precoUnitario = parseFloat(form.precoUnitario);
    const fase = parseInt(form.fase);
    const quantidadePorM2 = form.quantidadePorM2 ? parseFloat(form.quantidadePorM2) : 0;

    if (editingId) {
      // Editar material existente
      const updatedProject = {
        ...project,
        materiais: project.materiais.map(m =>
          m.id === editingId
            ? {
                ...m,
                nome: form.nome,
                quantidade,
                unidade: form.unidade,
                precoUnitario,
                precoTotal: quantidade * precoUnitario,
              }
            : m
        ),
      };
      updateProject(updatedProject);
      setEditingId(null);
    } else {
      // Adicionar novo material
      const diasPorFase = project.diasEstimados / 4;
      const diasParaUso = Math.floor((fase - 1) * diasPorFase);

      const newMaterial: Material = {
        id: `material-${Date.now()}`,
        nome: form.nome,
        quantidade,
        unidade: form.unidade,
        precoUnitario,
        precoTotal: quantidade * precoUnitario,
        comprado: false,
        instalado: false,
        ordemUso: fase * 100 + project.materiais.length,
        diasParaUso,
      };

      const updatedProject = {
        ...project,
        materiais: [...project.materiais, newMaterial].sort((a, b) => a.ordemUso - b.ordemUso),
      };
      updateProject(updatedProject);
    }

    resetForm();
  };

  const handleEdit = (material: Material) => {
    setForm({
      nome: material.nome,
      quantidade: material.quantidade.toString(),
      unidade: material.unidade,
      precoUnitario: material.precoUnitario.toString(),
      quantidadePorM2: '',
      fase: Math.floor(material.ordemUso / 100).toString(),
    });
    setEditingId(material.id);
    setShowForm(true);
  };

  const handleDelete = (materialId: string) => {
    if (!project) return;
    if (!confirm('Deseja realmente excluir este material?')) return;

    const updatedProject = {
      ...project,
      materiais: project.materiais.filter(m => m.id !== materialId),
    };
    updateProject(updatedProject);
  };

  const resetForm = () => {
    setForm({
      nome: '',
      quantidade: '',
      unidade: 'unid',
      precoUnitario: '',
      quantidadePorM2: '',
      fase: '1',
    });
    setShowForm(false);
    setEditingId(null);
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

  const calcularQuantidadePorM2 = () => {
    if (!project || !form.quantidadePorM2) return;
    const qtdPorM2 = parseFloat(form.quantidadePorM2);
    const total = qtdPorM2 * project.metrosQuadrados;
    setForm({ ...form, quantidade: total.toFixed(2) });
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Projeto não encontrado</p>
          <button onClick={() => navigate('/')} className="text-purple-600 hover:underline">
            Voltar para início
          </button>
        </div>
      </div>
    );
  }

  const custoTotal = project.materiais.reduce((acc, m) => acc + m.precoTotal, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 pb-6">
      {/* Header */}
      <div className="bg-purple-600 text-white shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/obra/${id}`)}
              className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-bold">Gerenciar Materiais</h1>
              <p className="text-sm opacity-90">{project.nome}</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Total de Materiais:</span>
            <span className="text-lg font-bold text-purple-600">{project.materiais.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Custo Total:</span>
            <span className="text-lg font-bold text-purple-600">
              R$ {custoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              {editingId ? 'Editar Material' : 'Adicionar Material'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Material *
                </label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  placeholder="Ex: Cimento (saco 50kg)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fase *</label>
                  <select
                    value={form.fase}
                    onChange={(e) => setForm({ ...form, fase: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                    required
                  >
                    <option value="1">1 - Fundação</option>
                    <option value="2">2 - Estrutura</option>
                    <option value="3">3 - Cobertura</option>
                    <option value="4">4 - Acabamento</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unidade *</label>
                  <select
                    value={form.unidade}
                    onChange={(e) => setForm({ ...form, unidade: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                    required
                  >
                    <option value="unid">unid</option>
                    <option value="kg">kg</option>
                    <option value="m">m</option>
                    <option value="m²">m²</option>
                    <option value="m³">m³</option>
                    <option value="saco">saco</option>
                    <option value="lata">lata</option>
                    <option value="milheiro">milheiro</option>
                    <option value="L">L</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantidade por m² (opcional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={form.quantidadePorM2}
                    onChange={(e) => setForm({ ...form, quantidadePorM2: e.target.value })}
                    placeholder="Ex: 0.8"
                    step="0.01"
                    min="0"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  />
                  <button
                    type="button"
                    onClick={calcularQuantidadePorM2}
                    disabled={!form.quantidadePorM2}
                    className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    Calcular
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {project.metrosQuadrados}m² × {form.quantidadePorM2 || '0'} = {form.quantidadePorM2 ? (parseFloat(form.quantidadePorM2) * project.metrosQuadrados).toFixed(2) : '0'} {form.unidade}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantidade Total *
                </label>
                <input
                  type="number"
                  value={form.quantidade}
                  onChange={(e) => setForm({ ...form, quantidade: e.target.value })}
                  placeholder="Ex: 100"
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preço Unitário (R$) *
                </label>
                <input
                  type="number"
                  value={form.precoUnitario}
                  onChange={(e) => setForm({ ...form, precoUnitario: e.target.value })}
                  placeholder="Ex: 35.00"
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  required
                />
                {form.quantidade && form.precoUnitario && (
                  <p className="text-sm text-purple-600 mt-1">
                    Total: R$ {(parseFloat(form.quantidade) * parseFloat(form.precoUnitario)).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 transition-colors"
                >
                  {editingId ? 'Salvar' : 'Adicionar'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Materials List */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Lista de Materiais</h3>

          {project.materiais.length === 0 ? (
            <p className="text-center text-gray-600 py-8">
              Nenhum material cadastrado ainda.
              <br />
              <button
                onClick={() => setShowForm(true)}
                className="text-purple-600 hover:underline mt-2"
              >
                Adicionar primeiro material
              </button>
            </p>
          ) : (
            <div className="space-y-3">
              {project.materiais
                .sort((a, b) => a.ordemUso - b.ordemUso)
                .map((material) => {
                  const fase = Math.floor(material.ordemUso / 100);
                  const faseNome = ['Fundação', 'Estrutura', 'Cobertura', 'Acabamento'][fase - 1];
                  
                  return (
                    <div
                      key={material.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{material.nome}</h4>
                          <p className="text-xs text-purple-600 mt-1">Fase {fase}: {faseNome}</p>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEdit(material)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(material.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Excluir"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div>
                          <span className="text-gray-600">Quantidade:</span>
                          <p className="font-medium">{material.quantidade} {material.unidade}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Unitário:</span>
                          <p className="font-medium">R$ {material.precoUnitario.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Total:</span>
                          <p className="font-medium text-purple-600">
                            R$ {material.precoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-3">
                        <span className={`text-xs px-2 py-1 rounded ${
                          material.comprado ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {material.comprado ? '✓ Comprado' : 'Não Comprado'}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          material.instalado ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {material.instalado ? '✓ Instalado' : 'Não Instalado'}
                        </span>
                      </div>

                      {/* Datas de Compra e Instalação */}
                      {(material.dataCompra || material.dataInstalacao) && (
                        <div className="mt-3 pt-3 border-t border-gray-100 space-y-1">
                          {material.dataCompra && (
                            <div className="flex items-center gap-2 text-xs text-blue-600">
                              <Clock className="w-3 h-3" />
                              <span>Comprado em: {new Date(material.dataCompra).toLocaleDateString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}</span>
                            </div>
                          )}
                          {material.dataInstalacao && (
                            <div className="flex items-center gap-2 text-xs text-green-600">
                              <CheckCircle className="w-3 h-3" />
                              <span>Instalado em: {new Date(material.dataInstalacao).toLocaleDateString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
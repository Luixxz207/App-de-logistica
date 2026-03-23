import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Plus, Send } from 'lucide-react';
import { Project, MaterialExtra } from '../types/project';

export default function WorkerView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [unidade, setUnidade] = useState('');
  const [precoUnitario, setPrecoUnitario] = useState('');
  const [solicitadoPor, setSolicitadoPor] = useState('');

  useState(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      const projects: Project[] = JSON.parse(savedProjects);
      const foundProject = projects.find(p => p.id === id);
      if (foundProject) {
        setProject(foundProject);
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!project) return;

    const novoMaterial: MaterialExtra = {
      id: `extra-${Date.now()}`,
      nome,
      quantidade: parseFloat(quantidade),
      unidade,
      precoUnitario: parseFloat(precoUnitario),
      precoTotal: parseFloat(quantidade) * parseFloat(precoUnitario),
      solicitadoPor,
      dataSolicitacao: new Date().toISOString(),
      aprovado: false,
      comprado: false,
    };

    const updatedProject = {
      ...project,
      materiaisExtras: [...project.materiaisExtras, novoMaterial],
    };

    // Update localStorage
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      const projects: Project[] = JSON.parse(savedProjects);
      const updatedProjects = projects.map(p =>
        p.id === updatedProject.id ? updatedProject : p
      );
      localStorage.setItem('projects', JSON.stringify(updatedProjects));
      setProject(updatedProject);
    }

    // Reset form
    setNome('');
    setQuantidade('');
    setUnidade('');
    setPrecoUnitario('');
    setSolicitadoPor('');
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Projeto não encontrado</p>
          <button
            onClick={() => navigate('/')}
            className="text-orange-600 hover:underline"
          >
            Voltar para início
          </button>
        </div>
      </div>
    );
  }

  const isValid = nome.trim() && quantidade && unidade.trim() && precoUnitario && solicitadoPor.trim();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100">
      {/* Header */}
      <div className="bg-orange-600 text-white shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/obra/${id}`)}
              className="p-2 hover:bg-orange-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Área dos Funcionários</h1>
              <p className="text-sm opacity-90">{project.nome}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Form to request materials */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Solicitar Material</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="solicitante" className="block text-sm font-medium text-gray-700 mb-1">
                Seu Nome
              </label>
              <input
                type="text"
                id="solicitante"
                value={solicitadoPor}
                onChange={(e) => setSolicitadoPor(e.target.value)}
                placeholder="Ex: João Silva"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="nomeMaterial" className="block text-sm font-medium text-gray-700 mb-1">
                Nome do Material
              </label>
              <input
                type="text"
                id="nomeMaterial"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Areia Fina"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="quantidade" className="block text-sm font-medium text-gray-700 mb-1">
                  Quantidade
                </label>
                <input
                  type="number"
                  id="quantidade"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                  placeholder="Ex: 10"
                  min="0.01"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="unidade" className="block text-sm font-medium text-gray-700 mb-1">
                  Unidade
                </label>
                <input
                  type="text"
                  id="unidade"
                  value={unidade}
                  onChange={(e) => setUnidade(e.target.value)}
                  placeholder="Ex: m³, kg, unid"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="preco" className="block text-sm font-medium text-gray-700 mb-1">
                Preço Unitário (R$)
              </label>
              <input
                type="number"
                id="preco"
                value={precoUnitario}
                onChange={(e) => setPrecoUnitario(e.target.value)}
                placeholder="Ex: 85.00"
                min="0.01"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                required
              />
              {quantidade && precoUnitario && (
                <p className="text-sm text-orange-600 mt-1">
                  Total: R$ {(parseFloat(quantidade) * parseFloat(precoUnitario)).toFixed(2)}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!isValid}
              className="w-full bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Enviar Solicitação
            </button>
          </form>
        </div>

        {/* List of pending requests */}
        {project.materiaisExtras.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Solicitações Enviadas</h2>
            
            <div className="space-y-3">
              {project.materiaisExtras.map((material) => (
                <div
                  key={material.id}
                  className={`p-4 border rounded-lg ${
                    material.aprovado
                      ? 'border-green-200 bg-green-50'
                      : 'border-yellow-200 bg-yellow-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{material.nome}</h3>
                      <p className="text-sm text-gray-600">
                        {material.quantidade} {material.unidade} × R$ {material.precoUnitario.toFixed(2)}
                      </p>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        Total: R$ {material.precoTotal.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Solicitado por: {material.solicitadoPor}
                      </p>
                    </div>
                    <div>
                      {material.aprovado ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {material.comprado ? 'Comprado' : 'Aprovado'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Pendente
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

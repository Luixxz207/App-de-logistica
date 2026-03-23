import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Building2, Home as HomeIcon, Hammer } from 'lucide-react';
import { Project, ProjectType } from '../types/project';
import { calcularMateriais } from '../data/materials';

export default function NewProject() {
  const navigate = useNavigate();
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState<ProjectType>('casa');
  const [metrosQuadrados, setMetrosQuadrados] = useState('');
  const [diasEstimados, setDiasEstimados] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const m2 = parseFloat(metrosQuadrados);
    const dias = parseInt(diasEstimados);

    const newProject: Project = {
      id: Date.now().toString(),
      nome,
      tipo,
      metrosQuadrados: m2,
      diasEstimados: dias,
      metrosPorDia: parseFloat((m2 / dias).toFixed(2)),
      dataInicio: new Date().toISOString(),
      materiais: calcularMateriais(tipo, m2, dias),
      materiaisExtras: [],
      atrasos: [],
    };

    // Save to localStorage
    const savedProjects = localStorage.getItem('projects');
    const projects = savedProjects ? JSON.parse(savedProjects) : [];
    projects.push(newProject);
    localStorage.setItem('projects', JSON.stringify(projects));

    navigate(`/obra/${newProject.id}`);
  };

  const isValid = nome.trim() && metrosQuadrados && parseFloat(metrosQuadrados) > 0 && diasEstimados && parseInt(diasEstimados) > 0;

  const metrosPorDia = metrosQuadrados && diasEstimados 
    ? (parseFloat(metrosQuadrados) / parseInt(diasEstimados)).toFixed(2) 
    : '0';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Nova Obra</h1>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-lg mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          {/* Nome do Projeto */}
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
              Nome do Projeto
            </label>
            <input
              type="text"
              id="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: Casa da Praia"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            />
          </div>

          {/* Metros Quadrados */}
          <div>
            <label htmlFor="metros" className="block text-sm font-medium text-gray-700 mb-2">
              Área (m²)
            </label>
            <input
              type="number"
              id="metros"
              value={metrosQuadrados}
              onChange={(e) => setMetrosQuadrados(e.target.value)}
              placeholder="Ex: 120"
              min="1"
              step="0.01"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            />
          </div>

          {/* Dias Estimados */}
          <div>
            <label htmlFor="dias" className="block text-sm font-medium text-gray-700 mb-2">
              Dias para Conclusão
            </label>
            <input
              type="number"
              id="dias"
              value={diasEstimados}
              onChange={(e) => setDiasEstimados(e.target.value)}
              placeholder="Ex: 180"
              min="1"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            />
            {metrosQuadrados && diasEstimados && (
              <p className="text-sm text-blue-600 mt-2">
                ≈ {metrosPorDia} m² por dia
              </p>
            )}
          </div>

          {/* Tipo de Projeto */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Tipo de Projeto
            </label>
            <div className="grid grid-cols-1 gap-3">
              <button
                type="button"
                onClick={() => setTipo('casa')}
                className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                  tipo === 'casa'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`p-2 rounded-lg ${tipo === 'casa' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  <HomeIcon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Casa</div>
                  <div className="text-sm text-gray-600">Residência unifamiliar</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTipo('edificio')}
                className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                  tipo === 'edificio'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`p-2 rounded-lg ${tipo === 'edificio' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Edifício</div>
                  <div className="text-sm text-gray-600">Prédio comercial ou residencial</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTipo('projeto-diferente')}
                className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                  tipo === 'projeto-diferente'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`p-2 rounded-lg ${tipo === 'projeto-diferente' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  <Hammer className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Projeto Diferente</div>
                  <div className="text-sm text-gray-600">Projeto personalizado</div>
                </div>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isValid}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Criar Obra
          </button>
        </form>
      </div>
    </div>
  );
}
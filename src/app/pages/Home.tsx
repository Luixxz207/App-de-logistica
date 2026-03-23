import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Plus, Building2, Home as HomeIcon, Hammer } from 'lucide-react';
import { Project } from '../types/project';
import { calcularProgressoAutomatico, calcularCustoTotal } from '../utils/progress';

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  const getProjectIcon = (tipo: string) => {
    switch (tipo) {
      case 'casa':
        return <HomeIcon className="w-6 h-6" />;
      case 'edificio':
        return <Building2 className="w-6 h-6" />;
      default:
        return <Hammer className="w-6 h-6" />;
    }
  };

  const getProjectTypeLabel = (tipo: string) => {
    switch (tipo) {
      case 'casa':
        return 'Casa';
      case 'edificio':
        return 'Edifício';
      default:
        return 'Projeto Diferente';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Minhas Obras</h1>
          <p className="text-sm text-gray-600 mt-1">Gerencie seus projetos de construção</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-6">
        {projects.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <Building2 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma obra cadastrada</h2>
            <p className="text-gray-600 mb-6">Comece criando seu primeiro projeto</p>
            <Link
              to="/nova-obra"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Nova Obra
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {projects.map((project) => {
                const progresso = calcularProgressoAutomatico(project);
                const custoTotal = calcularCustoTotal(project);

                return (
                  <Link
                    key={project.id}
                    to={`/obra/${project.id}`}
                    className="block bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                        {getProjectIcon(project.tipo)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">{project.nome}</h3>
                        <p className="text-sm text-gray-600">
                          {getProjectTypeLabel(project.tipo)} • {project.metrosQuadrados}m²
                        </p>
                        <p className="text-sm font-medium text-gray-900 mt-1">
                          R$ {custoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                        
                        {/* Progress Bar */}
                        <div className="mt-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-600">Progresso Automático</span>
                            <span className="text-xs font-medium text-blue-600">{progresso}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${progresso}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Floating Action Button */}
            <Link
              to="/nova-obra"
              className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-6 h-6" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
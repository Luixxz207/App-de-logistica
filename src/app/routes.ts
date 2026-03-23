import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import NewProject from './pages/NewProject';
import ProjectDetails from './pages/ProjectDetails';
import WorkerView from './pages/WorkerView';
import DelaysManagement from './pages/DelaysManagement';
import MaterialsManager from './pages/MaterialsManager';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/nova-obra',
    Component: NewProject,
  },
  {
    path: '/obra/:id',
    Component: ProjectDetails,
  },
  {
    path: '/funcionarios/:id',
    Component: WorkerView,
  },
  {
    path: '/atrasos/:id',
    Component: DelaysManagement,
  },
  {
    path: '/materiais/:id',
    Component: MaterialsManager,
  },
]);
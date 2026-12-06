import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastProvider } from './components/ui';
import { routes } from './routes';

// Client router. On the prerendered home page it picks up window.__staticRouterHydrationData automatically.
const router = createBrowserRouter(routes);

export default function App() {
  return <ToastProvider><RouterProvider router={router} /></ToastProvider>;
}

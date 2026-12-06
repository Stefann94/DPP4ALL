// Build-time renderer: turns a public route into static HTML (used by scripts/prerender.mjs).
// `prerender` waits for every lazy route chunk, so the output is the complete page, not a loading state.
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom';
import { ToastProvider } from './components/ui';
import { routes } from './routes';

export async function render(url: string): Promise<string> {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(new URL(url, 'http://localhost')));
  if (context instanceof Response) throw new Error(`Route ${url} answered with a redirect/response; it can't be prerendered.`);
  const router = createStaticRouter(handler.dataRoutes, context);
  const { prelude } = await prerenderToNodeStream(
    <StrictMode><ToastProvider><StaticRouterProvider router={router} context={context} /></ToastProvider></StrictMode>,
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}

// Build-time renderer used by scripts/prerender.mjs. Not shipped to browsers.
import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, HelmetServerState } from 'react-helmet-async';
import App from './App';

export async function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const { prelude } = await prerenderToNodeStream(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  let html = '';
  for await (const chunk of prelude as unknown as AsyncIterable<string | Uint8Array>) html += typeof chunk === "string" ? chunk : new TextDecoder().decode(chunk);
  const h = helmetContext.helmet;
  const head = h ? [h.title, h.meta, h.link].map((x) => x.toString()).join('\n') : '';
  return { html, head };
}

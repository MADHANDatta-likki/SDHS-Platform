import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { faqs } from './src/faqs';
import { PAGES, canonical } from './src/seo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Crawlers that skip JS still get the right title/description/canonical per route:
// write dist/<route>/index.html (the host serves real files before its SPA rewrite).
const faqJsonLd = `    <script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}).replace(/</g, '\\u003c')}</script>\n`;

function perRouteHead(): Plugin {
  let outDir = 'dist';
  return {
    name: 'per-route-head',
    apply: 'build',
    configResolved(c) { outDir = c.build.outDir; },
    closeBundle() {
      const base = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const [path, p] of Object.entries(PAGES)) {
        const html = base
          .replace(/<title>.*?<\/title>/, `<title>${esc(p.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(p.description)}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(p.title)}"`)
          .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(p.description)}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${canonical(path)}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${canonical(path)}"`)
          .replace('</head>', (p.index === false ? '    <meta name="robots" content="noindex" />\n' : '') + (path === '/faq' ? faqJsonLd : '') + '  </head>');
        const file = join(outDir, path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
      const urls = Object.entries(PAGES).filter(([, p]) => p.index !== false).map(([path]) => path);
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${canonical(u)}</loc></url>`).join('\n')}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({ plugins: [react(), perRouteHead()] });

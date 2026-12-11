import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { createMemoryHistory, createRouter } from 'vue-router';

const DIST_DIR = path.resolve('dist');
const BASE_HTML = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

const STATIC_ROUTES = [
  '/',
  '/institucional',
  '/proyectos-sociales',
  '/observatorio',
  '/mapeo-peru',
  '/repositorio',
  '/biblioteca',
  '/servicios',
];

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectHeadAndApp(templateHtml, { title, description, canonical, ogType, robots, jsonLd, appHtml }) {
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeHtml(robots)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  if (jsonLd && jsonLd.length > 0) {
    const jsonLdTag = `  <script id="ccomunes-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`;
    html = html.replace(/<\/head>/i, jsonLdTag);
  }

  html = html.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`);
  return html;
}

function writeRouteHtml(routePath, html) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html, 'utf8');
    return;
  }
  const relativeDir = routePath.replace(/^\/+/, '');
  const targetDir = path.join(DIST_DIR, relativeDir);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function generateSitemapXml(siteUrl, routes) {
  const today = new Date().toISOString().split('T')[0];
  const urlsXml = routes
    .map((routePath) => {
      const loc = routePath === '/' ? `${siteUrl}/` : `${siteUrl}${routePath}`;
      const priority = routePath === '/' ? '1.0' : routePath.startsWith('/repositorio/') ? '0.75' : '0.85';
      const changefreq = routePath === '/' ? 'weekly' : 'monthly';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf8');
}

function generateRobotsTxt(siteUrl) {
  const txt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), txt, 'utf8');
}

async function run() {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const seoConfig = await vite.ssrLoadModule('/src/utils/seoConfig.js');
    const App = (await vite.ssrLoadModule('/src/App.vue')).default;
    const HomeView = (await vite.ssrLoadModule('/src/views/HomeView.vue')).default;
    const InstitucionalView = (await vite.ssrLoadModule('/src/views/InstitucionalView.vue')).default;
    const ProyectosSocialesView = (await vite.ssrLoadModule('/src/views/ProyectosSocialesView.vue')).default;
    const ObservatorioView = (await vite.ssrLoadModule('/src/views/ObservatorioView.vue')).default;
    const MapeoPeruView = (await vite.ssrLoadModule('/src/views/MapeoPeruView.vue')).default;
    const RepositorioView = (await vite.ssrLoadModule('/src/views/RepositorioView.vue')).default;
    const RepositorioDetalleView = (await vite.ssrLoadModule('/src/views/RepositorioDetalleView.vue')).default;
    const BibliotecaView = (await vite.ssrLoadModule('/src/views/BibliotecaView.vue')).default;
    const ServiciosView = (await vite.ssrLoadModule('/src/views/ServiciosView.vue')).default;
    const NotFoundView = (await vite.ssrLoadModule('/src/views/NotFoundView.vue')).default;

    const {
      PUBLICACIONES_CON_SLUG,
      ROUTE_SEO_META,
      SITE_URL,
      buildCanonicalUrl,
      buildJsonLdForRoute,
      getPublicacionPorSlug,
    } = seoConfig;

    const routes = [
      { path: '/', name: 'home', component: HomeView },
      { path: '/institucional', name: 'institucional', component: InstitucionalView },
      { path: '/proyectos-sociales', name: 'proyectos', component: ProyectosSocialesView },
      { path: '/observatorio', name: 'observatorio', component: ObservatorioView },
      { path: '/mapeo-peru', name: 'mapeo', component: MapeoPeruView },
      { path: '/repositorio', name: 'repositorio', component: RepositorioView },
      { path: '/repositorio/:slug', name: 'repositorio-detalle', component: RepositorioDetalleView },
      { path: '/biblioteca', name: 'biblioteca', component: BibliotecaView },
      { path: '/servicios', name: 'servicios', component: ServiciosView },
      { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
    ];

    const publicationRoutes = PUBLICACIONES_CON_SLUG.map((p) => `/repositorio/${p.slug}`);
    const allIndexableRoutes = [...STATIC_ROUTES, ...publicationRoutes];

    console.log(`[prerender] Generando SSR estático para ${allIndexableRoutes.length} rutas + 404.html...`);

    async function renderPathToFile(routePath, isNotFound = false) {
      const router = createRouter({
        history: createMemoryHistory(),
        routes,
      });
      await router.push(routePath);
      await router.isReady();

      const app = createSSRApp(App);
      app.use(router);
      const appHtml = await renderToString(app);

      const cleanPath = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
      const canonical = buildCanonicalUrl(cleanPath);
      let title = ROUTE_SEO_META['/'].title;
      let description = ROUTE_SEO_META['/'].description;
      let customMeta = null;
      let ogType = 'website';
      let robots = 'index, follow';

      if (isNotFound) {
        title = 'Página no encontrada (404) | CCOMUNES';
        description = 'La página solicitada no existe en el portal institucional de CCOMUNES.';
        robots = 'noindex, nofollow';
      } else if (cleanPath.startsWith('/repositorio/')) {
        const slug = cleanPath.replace('/repositorio/', '');
        const pub = getPublicacionPorSlug(slug);
        if (pub) {
          title = `${pub.titulo} | Repositorio CCOMUNES`;
          description = `${pub.tipo} (${pub.anio}) · ${pub.autores}. ${pub.resumen}`.slice(0, 160);
          customMeta = { pub };
          ogType = 'article';
        }
      } else if (ROUTE_SEO_META[cleanPath]) {
        title = ROUTE_SEO_META[cleanPath].title;
        description = ROUTE_SEO_META[cleanPath].description;
      }

      const jsonLd = isNotFound ? [] : buildJsonLdForRoute(cleanPath, customMeta);
      const finalHtml = injectHeadAndApp(BASE_HTML, {
        title,
        description,
        canonical,
        ogType,
        robots,
        jsonLd,
        appHtml,
      });

      if (isNotFound) {
        fs.writeFileSync(path.join(DIST_DIR, '404.html'), finalHtml, 'utf8');
      } else {
        writeRouteHtml(cleanPath, finalHtml);
      }
    }

    for (const routePath of allIndexableRoutes) {
      await renderPathToFile(routePath, false);
      console.log(`  ✓ ${routePath}`);
    }

    await renderPathToFile('/404-not-found', true);
    console.log('  ✓ /404.html');

    generateSitemapXml(SITE_URL, allIndexableRoutes);
    console.log('  ✓ /sitemap.xml');

    generateRobotsTxt(SITE_URL);
    console.log('  ✓ /robots.txt');
  } finally {
    await vite.close();
  }
}

run().catch((err) => {
  console.error('[prerender] Error:', err);
  process.exit(1);
});
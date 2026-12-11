import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import InstitucionalView from '../views/InstitucionalView.vue';
import ProyectosSocialesView from '../views/ProyectosSocialesView.vue';
import ObservatorioView from '../views/ObservatorioView.vue';
import MapeoPeruView from '../views/MapeoPeruView.vue';
import RepositorioView from '../views/RepositorioView.vue';
import RepositorioDetalleView from '../views/RepositorioDetalleView.vue';
import BibliotecaView from '../views/BibliotecaView.vue';
import ServiciosView from '../views/ServiciosView.vue';
import NotFoundView from '../views/NotFoundView.vue';
import {
  ROUTE_SEO_META,
  DEFAULT_OG_IMAGE,
  buildCanonicalUrl,
  buildJsonLdForRoute,
  getPublicacionPorSlug,
} from '../utils/seoConfig';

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

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

function upsertMetaTag(attrName, attrValue, content) {
  if (typeof document === 'undefined') return;
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(schemas) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('ccomunes-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'ccomunes-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemas);
}

router.afterEach((to) => {
  if (typeof document === 'undefined') return;

  const cleanPath = to.path === '/' ? '/' : to.path.replace(/\/+$/, '');
  const canonical = buildCanonicalUrl(cleanPath);
  let title = ROUTE_SEO_META['/'].title;
  let description = ROUTE_SEO_META['/'].description;
  let customMeta = null;

  if (to.name === 'repositorio-detalle') {
    const pub = getPublicacionPorSlug(to.params.slug);
    if (pub) {
      title = `${pub.titulo} | Repositorio CCOMUNES`;
      description = `${pub.tipo} (${pub.anio}) · ${pub.autores}. ${pub.resumen}`.slice(0, 160);
      customMeta = { pub };
    } else {
      title = 'Publicación no encontrada | CCOMUNES';
    }
  } else if (to.name === 'not-found') {
    title = 'Página no encontrada (404) | CCOMUNES';
    description = 'La página solicitada no existe en el portal institucional de CCOMUNES.';
  } else if (ROUTE_SEO_META[cleanPath]) {
    title = ROUTE_SEO_META[cleanPath].title;
    description = ROUTE_SEO_META[cleanPath].description;
  }

  document.title = title;
  upsertCanonical(canonical);
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonical);
  upsertMetaTag('property', 'og:type', to.name === 'repositorio-detalle' ? 'article' : 'website');
  upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);

  if (to.name === 'not-found') {
    upsertMetaTag('name', 'robots', 'noindex, nofollow');
  } else {
    upsertMetaTag('name', 'robots', 'index, follow');
    upsertJsonLd(buildJsonLdForRoute(cleanPath, customMeta));
  }
});

export default router;

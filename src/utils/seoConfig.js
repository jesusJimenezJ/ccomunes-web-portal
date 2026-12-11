import { INSTITUCION, EVENTOS_2027, REPOSITORIO_PROPIO_SEED } from '../data/ccomunesData.js';

export const SITE_ORIGIN = 'https://jesusjimenezj.github.io';
export const SITE_BASE_PATH = '/ccomunes-web-portal';
export const SITE_URL = `${SITE_ORIGIN}${SITE_BASE_PATH}`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo-10.jpeg`;

export function slugify(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 85);
}

export const PUBLICACIONES_CON_SLUG = REPOSITORIO_PROPIO_SEED.map((pub) => ({
  ...pub,
  slug: slugify(`${pub.id}-${pub.titulo}`),
}));

export function getPublicacionPorSlug(slug) {
  return PUBLICACIONES_CON_SLUG.find((p) => p.slug === slug || p.id === slug) || null;
}

export const ROUTE_SEO_META = {
  '/': {
    title: 'CCOMUNES | Colectivo Comunitario de Psicología Social en el Perú',
    description:
      'Asociación Civil sin fines de lucro fundada en Lima en 2016. Investigación-Acción Participativa, Salud Mental Comunitaria, Observatorio Nacional, Mapeo en PSC y Formación.',
    breadcrumb: 'Inicio',
  },
  '/institucional': {
    title: 'Institucional, Estatuto y Consejo Directivo | CCOMUNES',
    description:
      'Conoce la identidad, misión, visión, fines estatutarios (Art. 3), 9 ejes temáticos y el Consejo Directivo del Colectivo Comunitario de Psicología Social (2016–2026).',
    breadcrumb: 'Institucional',
  },
  '/proyectos-sociales': {
    title: 'Proyectos Sociales e Intervención Territorial | CCOMUNES',
    description:
      'Iniciativas y proyectos sociales participativos en salud mental comunitaria, memoria juvenil y salud intercultural junto a organizaciones de base en Lima, Cusco y Ayacucho.',
    breadcrumb: 'Proyectos Sociales',
  },
  '/observatorio': {
    title: 'Observatorio Nacional de Salud Mental y Acción Comunitaria | CCOMUNES',
    description:
      'Registro georreferenciado de redes de apoyo mutuo, ollas comunes, colectivos juveniles y organizaciones comunitarias en el Perú.',
    breadcrumb: 'Observatorio',
  },
  '/mapeo-peru': {
    title: 'Mapeo de Psicología Social y Comunitaria en el Perú | CCOMUNES',
    description:
      'Directorio nacional de cátedras universitarias, grupos de investigación y programas de formación en Psicología Social y Comunitaria en universidades del Perú.',
    breadcrumb: 'Mapeo en PSC',
  },
  '/repositorio': {
    title: 'Repositorio de Investigaciones y Publicaciones Propias | CCOMUNES',
    description:
      'Acceso abierto a investigaciones, sistematizaciones de experiencias y ponencias del 10.º Aniversario (UNMSM, 2026) producidas por CCOMUNES.',
    breadcrumb: 'Repositorio',
  },
  '/biblioteca': {
    title: 'Biblioteca Abierta de Psicología Social Comunitaria | CCOMUNES',
    description:
      'Lecturas fundamentales, libros clásicos, manuales de Investigación-Acción Participativa (IAP) y guías metodológicas de acceso libre.',
    breadcrumb: 'Biblioteca',
  },
  '/servicios': {
    title: 'Asesoría, Consultoría Participativa e Incidencia Política | CCOMUNES',
    description:
      'Servicios de consultoría participativa, diseño y evaluación de proyectos sociales, sistematización de experiencias y convenios interinstitucionales.',
    breadcrumb: 'Consultoría y Servicios',
  },
};

export function buildCanonicalUrl(routePath) {
  const cleanPath = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  return cleanPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    '@id': `${SITE_URL}/#organization`,
    name: INSTITUCION.nombreCorto,
    legalName: INSTITUCION.nombreCompleto,
    alternateName: 'Colectivo Comunitario de Psicología Social',
    url: `${SITE_URL}/`,
    logo: DEFAULT_OG_IMAGE,
    foundingDate: '2016',
    email: INSTITUCION.correo,
    telephone: '+51976968901',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Jaime Herrera Ardiles 337',
      addressLocality: 'Pueblo Libre',
      addressRegion: 'Lima',
      addressCountry: 'PE',
    },
    sameAs: [
      'https://linktr.ee/ccomunes',
      'https://www.facebook.com/Ccomunes',
      'https://www.instagram.com/ccomunes.oficial',
      'https://www.tiktok.com/@colectivo.ccomunes',
      'https://www.youtube.com/@colectivoccomunes8536',
      'https://www.linkedin.com/in/ccomunes/',
    ],
  };
}

export function buildJsonLdForRoute(routePath, customMeta = null) {
  const schemas = [buildOrganizationSchema()];
  const canonical = buildCanonicalUrl(routePath);

  if (routePath === '/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'CCOMUNES · Colectivo Comunitario de Psicología Social',
      url: `${SITE_URL}/`,
      inLanguage: 'es-PE',
      publisher: { '@id': `${SITE_URL}/#organization` },
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Agenda Académica CCOMUNES 2027',
      itemListElement: EVENTOS_2027.map((ev, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Course',
          name: ev.titulo,
          description: ev.descripcion,
          provider: {
            '@type': 'Organization',
            name: INSTITUCION.nombreCorto,
            sameAs: `${SITE_URL}/`,
          },
        },
      })),
    });
  } else {
    const baseMeta = ROUTE_SEO_META[routePath];
    const items = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: `${SITE_URL}/`,
      },
    ];

    if (routePath.startsWith('/repositorio/') && customMeta?.pub) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Repositorio',
        item: `${SITE_URL}/repositorio`,
      });
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: customMeta.pub.titulo,
        item: canonical,
      });

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'ScholarlyArticle',
        headline: customMeta.pub.titulo,
        name: customMeta.pub.titulo,
        author: {
          '@type': 'Person',
          name: customMeta.pub.autores,
        },
        datePublished: String(customMeta.pub.anio),
        inLanguage: 'es',
        about: customMeta.pub.eje,
        abstract: customMeta.pub.resumen,
        url: canonical,
        publisher: { '@id': `${SITE_URL}/#organization` },
      });
    } else if (baseMeta) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: baseMeta.breadcrumb,
        item: canonical,
      });
    }

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  return schemas;
}


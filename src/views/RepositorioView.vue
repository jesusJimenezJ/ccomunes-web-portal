<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { REPOSITORIO_PROPIO_SEED, EJES_TEMATICOS } from '../data/ccomunesData';
import { PUBLICACIONES_CON_SLUG, slugify } from '../utils/seoConfig';
import { ccomunesApi } from '../services/ccomunesApi';

const publicaciones = ref([...PUBLICACIONES_CON_SLUG]);
const busqueda = ref('');
const filtroEje = ref('');
const filtroTipo = ref('');
const pubActiva = ref(null);

function enriquecerConSlug(lista) {
  return lista.map((item) => ({
    ...item,
    slug: item.slug || slugify(`${item.id}-${item.titulo}`),
  }));
}

onMounted(async () => {
  try {
    const apiData = await ccomunesApi.getRepositorio();
    if (Array.isArray(apiData) && apiData.length >= REPOSITORIO_PROPIO_SEED.length) {
      publicaciones.value = enriquecerConSlug(apiData);
    } else {
      publicaciones.value = [...PUBLICACIONES_CON_SLUG];
    }
  } catch {
    publicaciones.value = [...PUBLICACIONES_CON_SLUG];
  }
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
});

function onKeyDown(e) {
  if (e.key === 'Escape' && pubActiva.value) {
    cerrarVisor();
  }
}

const filtradas = computed(() => {
  const q = busqueda.value.trim().toLowerCase();
  return publicaciones.value.filter((p) => {
    const matchTexto = !q ||
      (p.titulo && p.titulo.toLowerCase().includes(q)) ||
      (p.autores && p.autores.toLowerCase().includes(q)) ||
      (p.resumen && p.resumen.toLowerCase().includes(q)) ||
      String(p.anio || '').includes(q);
    const matchEje = !filtroEje.value || p.eje === filtroEje.value;
    const matchTipo = !filtroTipo.value || p.tipo === filtroTipo.value;
    return matchTexto && matchEje && matchTipo;
  });
});

function limpiarFiltros() {
  busqueda.value = '';
  filtroEje.value = '';
  filtroTipo.value = '';
}

function getDownloadUrl(url) {
  if (!url) return '';
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
  const docMatch = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docMatch) return `https://docs.google.com/document/d/${docMatch[1]}/export?format=pdf`;
  return url;
}

function getPreviewUrl(url) {
  if (!url) return '';
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
  const docMatch = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docMatch) return `https://docs.google.com/document/d/${docMatch[1]}/preview`;
  const folderMatch = url.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return `https://drive.google.com/embeddedfolderview?id=${folderMatch[1]}#list`;
  return url;
}

function abrirVisor(pub) {
  pubActiva.value = pub;
  document.body.style.overflow = 'hidden';
}

function cerrarVisor() {
  pubActiva.value = null;
  document.body.style.overflow = '';
}
</script>

<template>
  <section style="padding:52px 0 36px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <span class="cc-badge-green" style="margin-bottom:10px;">Producción Institucional (Art. 3 inc. b y c)</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Repositorio de Investigaciones y Publicaciones CCOMUNES</h1>
      <p style="color:#475569;max-width:780px;margin:0;">
        Investigaciones propias, sistematizaciones de experiencias comunitarias, diagnósticos territoriales y ponencias del 10.º Aniversario (UNMSM, 2026).
      </p>
    </div>
  </section>

  <section class="cc-section">
    <div class="cc-container">
      <div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:14px;margin-bottom:14px;" class="rep-filters">
        <input
          v-model="busqueda"
          type="search"
          placeholder="Buscar por palabra clave, autor, título o año..."
          class="cc-input"
        />
        <select v-model="filtroEje" class="cc-select">
          <option value="">Todos los ejes temáticos (9 líneas)</option>
          <option v-for="eje in EJES_TEMATICOS" :key="eje.num" :value="eje.titulo">{{ eje.num }}. {{ eje.titulo }}</option>
        </select>
        <select v-model="filtroTipo" class="cc-select">
          <option value="">Todos los tipos de publicación</option>
          <option>Sistematización de Experiencia</option>
          <option>Artículo / Investigación</option>
          <option>Ponencia / Evento Aniversario</option>
          <option>Propuesta de Política Pública</option>
          <option>Informe Técnico</option>
        </select>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:0.85rem;color:#64748B;">
        <span>Mostrando <strong>{{ filtradas.length }}</strong> de {{ publicaciones.length }} publicaciones</span>
        <button
          v-if="busqueda || filtroEje || filtroTipo"
          type="button"
          @click="limpiarFiltros"
          style="background:none;border:none;color:#1B5E20;font-weight:700;cursor:pointer;text-decoration:underline;padding:0;"
        >
          Limpiar filtros
        </button>
      </div>

      <div v-if="filtradas.length === 0" class="cc-card" style="text-align:center;padding:36px 20px;">
        <p style="margin:0 0 12px;color:#475569;">No se encontraron publicaciones con los filtros seleccionados.</p>
        <button type="button" @click="limpiarFiltros" class="cc-btn cc-btn-outline">Ver todas las publicaciones</button>
      </div>

      <div v-else style="display:grid;gap:18px;">
        <article v-for="pub in filtradas" :key="pub.id" class="cc-card" style="display:flex;justify-content:space-between;align-items:flex-start;gap:24px;flex-wrap:wrap;">
          <div style="max-width:760px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="cc-badge-green">{{ pub.tipo }}</span>
              <span class="cc-badge-amber">{{ pub.eje }}</span>
              <span style="font-size:0.82rem;color:#64748B;">Año {{ pub.anio }}</span>
            </div>
            <h2 style="font-size:1.2rem;font-weight:700;margin:0 0 6px;">
              <RouterLink :to="`/repositorio/${pub.slug}`" style="color:inherit;text-decoration:none;">
                {{ pub.titulo }}
              </RouterLink>
            </h2>
            <div style="font-size:0.85rem;color:#1B5E20;font-weight:600;margin-bottom:8px;">{{ pub.autores }}</div>
            <p style="font-size:0.93rem;color:#475569;margin:0;">{{ pub.resumen }}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:stretch;min-width:190px;">
            <button
              v-if="pub.archivoUrl"
              type="button"
              @click="abrirVisor(pub)"
              class="cc-btn cc-btn-primary"
              style="justify-content:center;"
            >
              Ver documento aquí
            </button>
            <RouterLink
              :to="`/repositorio/${pub.slug}`"
              class="cc-btn cc-btn-outline"
              style="justify-content:center;font-size:0.84rem;padding:8px 14px;"
            >
              Ficha completa &rarr;
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- VENTANA EMERGENTE (MODAL) DE REPOSITORIO -->
  <div v-if="pubActiva" class="cc-modal-backdrop" @click.self="cerrarVisor">
    <div class="cc-modal-box">
      <div class="cc-modal-header">
        <div style="min-width:0;padding-right:12px;">
          <div style="font-size:0.76rem;font-weight:700;color:#1B5E20;text-transform:uppercase;">
            {{ pubActiva.tipo }} · {{ pubActiva.anio }}
          </div>
          <h3 style="margin:2px 0 0;font-size:1.02rem;font-weight:800;color:#0F172A;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            {{ pubActiva.titulo }}
          </h3>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          <a
            :href="getDownloadUrl(pubActiva.archivoUrl)"
            target="_blank"
            rel="noopener"
            class="cc-btn cc-btn-primary"
            style="padding:7px 14px;font-size:0.82rem;"
          >
            Descargar ↓
          </a>
          <a
            :href="pubActiva.archivoUrl"
            target="_blank"
            rel="noopener"
            class="cc-btn cc-btn-outline"
            style="padding:7px 12px;font-size:0.82rem;"
          >
            Drive ↗
          </a>
          <button type="button" @click="cerrarVisor" class="cc-modal-close" aria-label="Cerrar lector">✕</button>
        </div>
      </div>
      <div class="cc-modal-body">
        <iframe
          :src="getPreviewUrl(pubActiva.archivoUrl)"
          class="cc-modal-iframe"
          allow="autoplay"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cc-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
}

.cc-modal-box {
  width: 100%;
  max-width: 1020px;
  height: 88vh;
  background: #FFFFFF;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
}

.cc-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  background: #FAF8F5;
  border-bottom: 1px solid #E2E8F0;
}

.cc-modal-close {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid #CBD5E1;
  background: #FFFFFF;
  color: #0F172A;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.cc-modal-close:hover {
  background: #FEE2E2;
  border-color: #FCA5A5;
  color: #991B1B;
}

.cc-modal-body {
  flex: 1;
  background: #FFFFFF;
}

.cc-modal-iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

@media (max-width: 768px) {
  .rep-filters {
    grid-template-columns: 1fr !important;
  }
  .cc-modal-backdrop {
    padding: 8px;
  }
  .cc-modal-box {
    height: 92vh;
  }
  .cc-modal-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>

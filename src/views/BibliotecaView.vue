<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { ccomunesApi } from '../services/ccomunesApi';
import { EJES_TEMATICOS } from '../data/ccomunesData';

const recursos = ref([]);
const filtroEje = ref('');
const filtroTipo = ref('');
const busqueda = ref('');
const docActivo = ref(null);

onMounted(async () => {
  recursos.value = await ccomunesApi.getBiblioteca();
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
});

function onKeyDown(e) {
  if (e.key === 'Escape' && docActivo.value) {
    cerrarVisor();
  }
}

const filtrados = computed(() => {
  return recursos.value.filter((r) => {
    const matchEje = !filtroEje.value || r.eje === filtroEje.value;
    const matchTipo = !filtroTipo.value || r.tipo === filtroTipo.value;
    const matchText = !busqueda.value ||
      r.titulo.toLowerCase().includes(busqueda.value.toLowerCase()) ||
      r.autor.toLowerCase().includes(busqueda.value.toLowerCase());
    return matchEje && matchTipo && matchText;
  });
});

function getPreviewUrl(url) {
  if (!url) return '';
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
  const docMatch = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docMatch) return `https://docs.google.com/document/d/${docMatch[1]}/preview`;
  return url;
}

function getDownloadUrl(url) {
  if (!url) return '';
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
  const docMatch = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docMatch) return `https://docs.google.com/document/d/${docMatch[1]}/export?format=pdf`;
  return url;
}

function abrirVisor(item) {
  docActivo.value = item;
  document.body.style.overflow = 'hidden';
}

function cerrarVisor() {
  docActivo.value = null;
  document.body.style.overflow = '';
}
</script>

<template>
  <section style="padding:52px 0 36px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <span class="cc-badge-amber" style="margin-bottom:10px;">Acceso Abierto al Conocimiento (Art. 3 inc. c)</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Biblioteca de Psicología Social Comunitaria</h1>
      <p style="color:#475569;max-width:780px;margin:0;">
        Lecturas fundamentales, manuales metodológicos de Investigación-Acción Participativa (IAP) y guías prácticas de lectura libre en esta misma página.
      </p>
    </div>
  </section>

  <section class="cc-section">
    <div class="cc-container">
      <div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:14px;margin-bottom:28px;" class="bib-filters">
        <input v-model="busqueda" placeholder="Buscar por autor o título..." class="cc-input" />
        <select v-model="filtroEje" class="cc-select">
          <option value="">Todos los ejes temáticos</option>
          <option v-for="eje in EJES_TEMATICOS" :key="eje.num" :value="eje.titulo">{{ eje.titulo }}</option>
        </select>
        <select v-model="filtroTipo" class="cc-select">
          <option value="">Todos los formatos</option>
          <option>Libro Clásico</option>
          <option>Manual Metodológico</option>
          <option>Guía Metodológica</option>
          <option>Guía de Análisis</option>
          <option>Artículo / Ensayo</option>
          <option>Artículo Científico</option>
          <option>Investigación / Estudio de Caso</option>
          <option>Capítulo Metodológico</option>
        </select>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px;">
        <div v-for="item in filtrados" :key="item.id" class="cc-card" style="display:flex;flex-direction:column;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
            <span class="cc-badge-green">{{ item.tipo }}</span>
            <span style="font-size:0.78rem;color:#64748B;">{{ item.eje }}</span>
          </div>
          <h2 style="font-size:1.05rem;font-weight:700;margin:0 0 6px;">{{ item.titulo }}</h2>
          <div style="font-size:0.86rem;font-weight:600;color:#1B5E20;margin-bottom:10px;">{{ item.autor }} ({{ item.anio }})</div>
          <p style="font-size:0.88rem;color:#475569;flex:1;margin:0 0 16px;">{{ item.ficha }}</p>
          <button
            v-if="item.driveUrl"
            type="button"
            @click="abrirVisor(item)"
            class="cc-btn cc-btn-primary"
            style="width:100%;justify-content:center;"
          >
            Leer documento aquí
          </button>
          <span v-else class="cc-btn cc-btn-outline" style="width:100%;justify-content:center;opacity:0.7;cursor:default;">
            Próximamente disponible
          </span>
        </div>
      </div>
    </div>
  </section>

  <!-- VENTANA EMERGENTE (MODAL) DE LECTURA INTEGRADA -->
  <div v-if="docActivo" class="cc-modal-backdrop" @click.self="cerrarVisor">
    <div class="cc-modal-box">
      <div class="cc-modal-header">
        <div style="min-width:0;padding-right:12px;">
          <div style="font-size:0.76rem;font-weight:700;color:#1B5E20;text-transform:uppercase;letter-spacing:0.04em;">
            {{ docActivo.tipo }} · {{ docActivo.autor }} ({{ docActivo.anio }})
          </div>
          <h3 style="margin:2px 0 0;font-size:1.02rem;font-weight:800;color:#0F172A;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            {{ docActivo.titulo }}
          </h3>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          <a
            :href="getDownloadUrl(docActivo.driveUrl)"
            target="_blank"
            rel="noopener"
            class="cc-btn cc-btn-primary"
            style="padding:7px 14px;font-size:0.82rem;"
          >
            Descargar ↓
          </a>
          <a
            :href="docActivo.driveUrl"
            target="_blank"
            rel="noopener"
            class="cc-btn cc-btn-outline"
            style="padding:7px 12px;font-size:0.82rem;"
            title="Abrir en Google Drive"
          >
            Drive ↗
          </a>
          <button type="button" @click="cerrarVisor" class="cc-modal-close" aria-label="Cerrar lector">✕</button>
        </div>
      </div>
      <div class="cc-modal-body">
        <iframe
          :src="getPreviewUrl(docActivo.driveUrl)"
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
  background: #1E293B;
}

.cc-modal-iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

@media (max-width: 768px) {
  .bib-filters {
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


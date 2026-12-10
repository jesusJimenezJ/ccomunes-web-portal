<script setup>
import { ref, computed, onMounted } from 'vue';
import { ccomunesApi } from '../services/ccomunesApi';

const publicaciones = ref([]);
const filtroTipo = ref('');
const filtroTexto = ref('');

onMounted(async () => {
  publicaciones.value = await ccomunesApi.getRepositorioPropio();
});

const filtradas = computed(() => {
  return publicaciones.value.filter((p) => {
    const matchTipo = !filtroTipo.value || p.tipo === filtroTipo.value;
    const matchTexto = !filtroTexto.value ||
      p.titulo.toLowerCase().includes(filtroTexto.value.toLowerCase()) ||
      p.resumen.toLowerCase().includes(filtroTexto.value.toLowerCase());
    return matchTipo && matchTexto;
  });
});
</script>

<template>
  <section style="padding:52px 0 36px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <span class="cc-badge-anniversary" style="margin-bottom:10px;">Producción Propia (Art. 3 inc. b)</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Repositorio de Publicaciones Propias</h1>
      <p style="color:#475569;max-width:760px;margin:0;">
        Artículos académicos, informes técnicos, propuestas de políticas públicas y sistematizaciones de experiencias elaboradas por CCOMUNES.
      </p>
    </div>
  </section>

  <section class="cc-section" style="padding-top:36px;">
    <div class="cc-container">
      <div style="display:grid;grid-template-columns:2fr 1fr;gap:12px;margin-bottom:28px;">
        <input v-model="filtroTexto" placeholder="Buscar por título o palabra clave..." class="cc-input" />
        <select v-model="filtroTipo" class="cc-select">
          <option value="">Todos los tipos de documento</option>
          <option>Sistematización de Experiencia</option>
          <option>Propuesta de Política Pública</option>
          <option>Informe Técnico</option>
          <option>Artículo Académico</option>
        </select>
      </div>

      <div style="display:grid;gap:18px;">
        <article v-for="pub in filtradas" :key="pub.id" class="cc-card">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <span class="cc-badge-green">{{ pub.tipo }}</span>
            <span style="font-size:0.82rem;font-weight:700;color:#B45309;">Año {{ pub.anio }} · {{ pub.eje }}</span>
          </div>
          <h2 style="font-size:1.2rem;margin:0 0 6px;">{{ pub.titulo }}</h2>
          <div style="font-size:0.85rem;color:#64748B;margin-bottom:10px;">Autores: {{ pub.autores }}</div>
          <p style="font-size:0.93rem;color:#475569;margin:0 0 16px;">{{ pub.resumen }}</p>
          <div>
            <a v-if="pub.archivoUrl" :href="pub.archivoUrl" target="_blank" rel="noopener" class="cc-btn cc-btn-primary">
              Leer / Descargar en Google Drive ↗
            </a>
            <span v-else class="cc-btn cc-btn-outline" style="opacity:0.7;cursor:default;">
              Próximamente en Google Drive
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>


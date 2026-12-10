<script setup>
import { ref, computed, onMounted } from 'vue';
import { ccomunesApi } from '../services/ccomunesApi';
import { EJES_TEMATICOS } from '../data/ccomunesData';

const recursos = ref([]);
const filtroEje = ref('');
const filtroTexto = ref('');

onMounted(async () => {
  recursos.value = await ccomunesApi.getBiblioteca();
});

const filtrados = computed(() => {
  return recursos.value.filter((r) => {
    const matchEje = !filtroEje.value || r.eje === filtroEje.value;
    const matchTexto = !filtroTexto.value ||
      r.titulo.toLowerCase().includes(filtroTexto.value.toLowerCase()) ||
      r.autor.toLowerCase().includes(filtroTexto.value.toLowerCase());
    return matchEje && matchTexto;
  });
});
</script>

<template>
  <section style="padding:52px 0 36px;background:#F8FAFC;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <span class="cc-badge-green" style="margin-bottom:10px;">Acceso Abierto al Conocimiento</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Biblioteca Comunitaria Abierta</h1>
      <p style="color:#475569;max-width:760px;margin:0;">
        Selección bibliográfica, manuales metodológicos y guías prácticas de Psicología Social-Comunitaria Latinoamericana organizadas por nuestros 9 ejes temáticos.
      </p>
    </div>
  </section>

  <section class="cc-section" style="padding-top:36px;">
    <div class="cc-container">
      <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:12px;margin-bottom:28px;">
        <input v-model="filtroTexto" placeholder="Buscar libro, autor o manual..." class="cc-input" />
        <select v-model="filtroEje" class="cc-select">
          <option value="">Todos los ejes temáticos</option>
          <option v-for="e in EJES_TEMATICOS" :key="e.num" :value="e.titulo">{{ e.titulo }}</option>
        </select>
      </div>

      <div class="cc-grid-3">
        <article v-for="item in filtrados" :key="item.id" class="cc-card">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
            <span class="cc-badge-anniversary">{{ item.tipo }}</span>
            <span style="font-size:0.8rem;color:#64748B;">{{ item.anio }}</span>
          </div>
          <h2 style="font-size:1.1rem;margin:0 0 6px;">{{ item.titulo }}</h2>
          <div style="font-size:0.85rem;font-weight:600;color:#1B5E20;margin-bottom:8px;">{{ item.autor }}</div>
          <div style="font-size:0.78rem;color:#B45309;margin-bottom:10px;">Eje: {{ item.eje }}</div>
          <p style="font-size:0.9rem;color:#475569;margin:0 0 16px;flex:1;">{{ item.ficha }}</p>
          <a v-if="item.driveUrl" :href="item.driveUrl" target="_blank" rel="noopener" class="cc-btn cc-btn-primary" style="width:100%;justify-content:center;">
            Leer / Descargar en Google Drive ↗
          </a>
          <span v-else class="cc-btn cc-btn-outline" style="width:100%;justify-content:center;opacity:0.7;cursor:default;">
            Próximamente en Google Drive
          </span>
        </article>
      </div>
    </div>
  </section>
</template>


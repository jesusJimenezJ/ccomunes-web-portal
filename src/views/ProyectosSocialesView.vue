<script setup>
import { ref, computed } from 'vue';
import { PROYECTOS_SOCIALES_LISTA, EJES_TEMATICOS } from '../data/ccomunesData';

const filtroEje = ref('');
const proyectosFiltrados = computed(() => {
  if (!filtroEje.value) return PROYECTOS_SOCIALES_LISTA;
  return PROYECTOS_SOCIALES_LISTA.filter((p) => p.eje === filtroEje.value);
});
</script>

<template>
  <section style="padding:clamp(48px,6vw,76px) 0 40px;background:#FAF8F5;border-bottom:1px solid #E4E4E7;">
    <div class="cc-container">
      <span class="cc-badge-green" style="margin-bottom:12px;">Área 03 · Intervención y Praxis Territorial</span>
      <h1 style="font-size:clamp(2rem,4vw,2.8rem);margin:0 0 14px;">Proyectos Sociales</h1>
      <p style="color:#52525B;max-width:760px;font-size:1.05rem;margin:0;">
        Diseñamos, formulamos e implementamos intervenciones participativas junto a organizaciones comunitarias, colectivos juveniles e instituciones aliadas en diversas regiones del Perú.
      </p>
    </div>
  </section>

  <section class="cc-section" style="padding-top:40px;">
    <div class="cc-container">
      <!-- Barra de filtros tipo Pills -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:36px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button
            @click="filtroEje = ''"
            class="pill-filter"
            :class="{ active: filtroEje === '' }"
          >
            Todos ({{ PROYECTOS_SOCIALES_LISTA.length }})
          </button>
          <button
            v-for="e in ['Salud mental comunitaria', 'Poder y participación', 'Ruralidad']"
            :key="e"
            @click="filtroEje = e"
            class="pill-filter"
            :class="{ active: filtroEje === e }"
          >
            {{ e }}
          </button>
        </div>
        <router-link to="/servicios" class="cc-btn cc-btn-primary">Proponer proyecto conjunto &rarr;</router-link>
      </div>

      <!-- Lista Editorial de Proyectos -->
      <div style="display:grid;gap:24px;">
        <article v-for="(proy, idx) in proyectosFiltrados" :key="proy.id" class="project-editorial-card">
          <div class="project-index">0{{ idx + 1 }}</div>
          <div class="project-content">
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:10px;">
              <span class="cc-badge-anniversary">{{ proy.estado }}</span>
              <span class="cc-badge-green">{{ proy.eje }}</span>
            </div>
            <h2 style="font-size:1.35rem;margin:0 0 10px;">{{ proy.titulo }}</h2>
            <p style="font-size:0.96rem;color:#52525B;margin:0 0 18px;max-width:820px;">{{ proy.descripcion }}</p>
            <div class="project-meta-grid">
              <div><strong>Territorio:</strong> {{ proy.territorio }}</div>
              <div><strong>Articulación:</strong> {{ proy.aliados }}</div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pill-filter {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #D4D4D8;
  background: #FFFFFF;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  color: #52525B;
  cursor: pointer;
  transition: all 0.18s ease;
}
.pill-filter:hover {
  border-color: #1B5E20;
  color: #1B5E20;
}
.pill-filter.active {
  background: #1B5E20;
  border-color: #1B5E20;
  color: #FFFFFF;
}

.project-editorial-card {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 20px;
  padding: 28px;
  border: 1px solid #E4E4E7;
  border-radius: 18px;
  background: #FFFFFF;
  transition: all 0.25s ease;
}
.project-editorial-card:hover {
  border-color: #1B5E20;
  box-shadow: 0 14px 32px -12px rgba(27, 94, 32, 0.14);
}
.project-index {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  color: #D4D4D8;
  line-height: 1;
}
.project-editorial-card:hover .project-index {
  color: #1B5E20;
}
.project-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid #F4F4F5;
  font-size: 0.86rem;
  color: #52525B;
}

@media (max-width: 640px) {
  .project-editorial-card {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
</style>

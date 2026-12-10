<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { INSTITUCION, AREAS_ESTATUTARIAS, EJES_TEMATICOS, CARRUSEL_FOTOS_HOME, EVENTOS_2027 } from '../data/ccomunesData';

const slideFotoActual = ref(0);
const eventoActivo = ref(0);
let timerFotos = null;

function siguienteFoto() {
  slideFotoActual.value = (slideFotoActual.value + 1) % CARRUSEL_FOTOS_HOME.length;
}
function anteriorFoto() {
  slideFotoActual.value = (slideFotoActual.value - 1 + CARRUSEL_FOTOS_HOME.length) % CARRUSEL_FOTOS_HOME.length;
}

onMounted(() => {
  timerFotos = setInterval(siguienteFoto, 6000);
});
onUnmounted(() => {
  if (timerFotos) clearInterval(timerFotos);
});
</script>

<template>
  <!-- HERO EDITORIAL ASIMÉTRICO -->
  <section class="hero-section">
    <div class="cc-container hero-grid">
      <div class="hero-copy">
        <div class="hero-badges">
          <span class="cc-badge-anniversary">{{ INSTITUCION.aniversario }}</span>
          <span class="cc-badge-green">{{ INSTITUCION.lema }}</span>
        </div>

        <h1 class="hero-title">
          La organización comunitaria <span class="text-accent">transforma</span> realidades.
        </h1>

        <p class="hero-lead">
          Colectivo de egresados y estudiantes de psicología fundado en Lima en 2016. Co-construimos conocimiento crítico, formación participativa y acción territorial junto a organizaciones sociales en el Perú y América Latina.
        </p>

        <div class="hero-ctas">
          <a :href="INSTITUCION.lmsUrl" target="_blank" rel="noopener" class="cc-btn cc-btn-primary" style="padding:13px 24px;">
            Explorar Aula Virtual &rarr;
          </a>
          <router-link to="/proyectos-sociales" class="cc-btn cc-btn-outline" style="padding:13px 22px;">
            Proyectos Sociales
          </router-link>
          <router-link to="/institucional" class="cc-btn cc-btn-outline" style="padding:13px 22px;">
            Nosotros y Equipo
          </router-link>
        </div>

        <!-- Métricas editoriales limpias -->
        <div class="hero-stats">
          <div>
            <div class="stat-num">10 años</div>
            <div class="stat-label">Praxis comunitaria (2016–2026)</div>
          </div>
          <div>
            <div class="stat-num">5 áreas</div>
            <div class="stat-label">Acción estatutaria integral</div>
          </div>
          <div>
            <div class="stat-num">7 programas</div>
            <div class="stat-label">Agenda académica 2027</div>
          </div>
        </div>
      </div>

      <!-- CARRUSEL EDITORIAL DE CRÓNICAS VISUALES -->
      <div class="hero-carousel">
        <div
          class="carousel-stage"
          :style="{ background: CARRUSEL_FOTOS_HOME[slideFotoActual].colorFondo }"
        >
          <div class="carousel-top">
            <span class="carousel-pill">{{ CARRUSEL_FOTOS_HOME[slideFotoActual].etiqueta }}</span>
            <span class="carousel-counter">0{{ slideFotoActual + 1 }} / 0{{ CARRUSEL_FOTOS_HOME.length }}</span>
          </div>

          <div class="carousel-body">
            <h2 class="carousel-heading">{{ CARRUSEL_FOTOS_HOME[slideFotoActual].titulo }}</h2>
            <p class="carousel-desc">{{ CARRUSEL_FOTOS_HOME[slideFotoActual].subtitulo }}</p>
          </div>

          <div class="carousel-controls">
            <div class="carousel-dots">
              <button
                v-for="(_, i) in CARRUSEL_FOTOS_HOME"
                :key="i"
                @click="slideFotoActual = i"
                class="dot-btn"
                :class="{ active: i === slideFotoActual }"
                :aria-label="`Ir a diapositiva ${i + 1}`"
              ></button>
            </div>
            <div class="carousel-arrows">
              <button @click="anteriorFoto" class="arrow-btn" aria-label="Anterior">&larr;</button>
              <button @click="siguienteFoto" class="arrow-btn" aria-label="Siguiente">&rarr;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CINTA CONTINUA (MARQUEE) DE LOS 9 EJES TEMÁTICOS -->
  <div class="marquee-band" aria-label="Ejes temáticos de CCOMUNES">
      <div class="marquee-track">
        <span
          v-for="(eje, idx) in [...EJES_TEMATICOS, ...EJES_TEMATICOS]"
          :key="`${eje.num}-${idx}`"
          class="marquee-item"
        >
          <span class="marquee-num">{{ eje.num }}</span>
          <span>{{ eje.titulo }}</span>
        </span>
      </div>
    </div>

  <!-- AGENDA ACADÉMICA 2027 (DISEÑO INTERACTIVO TIPO ÍNDICE + DETALLE) -->
  <section class="cc-section cc-section-subtle">
    <div class="cc-container">
      <div class="section-header-row">
        <div>
          <span class="cc-badge-anniversary" style="margin-bottom:10px;">Proyección Académica 2027</span>
          <h2 class="section-title">Programas, Cursos y Congreso Internacional 2027</h2>
        </div>
        <a :href="INSTITUCION.lmsUrl" target="_blank" rel="noopener" class="cc-btn cc-btn-primary">
          Ver catálogo en Aula Virtual &rarr;
        </a>
      </div>

      <div class="agenda-2027-layout">
        <!-- Lista interactiva izquierda -->
        <div class="agenda-list">
          <button
            v-for="(ev, idx) in EVENTOS_2027"
            :key="ev.numero"
            @click="eventoActivo = idx"
            @mouseenter="eventoActivo = idx"
            class="agenda-row"
            :class="{ active: eventoActivo === idx }"
          >
            <span class="agenda-num">{{ ev.numero }}</span>
            <div class="agenda-row-text">
              <div class="agenda-row-title">{{ ev.titulo }}</div>
              <div class="agenda-row-meta">{{ ev.categoria }}</div>
            </div>
            <span class="agenda-arrow">&rarr;</span>
          </button>
        </div>

        <!-- Visor detalle derecha -->
        <div class="agenda-preview">
          <div class="preview-card">
            <div class="preview-top">
              <span class="cc-badge-green">Programa {{ EVENTOS_2027[eventoActivo].numero }} · {{ EVENTOS_2027[eventoActivo].categoria }}</span>
              <span class="preview-modality">{{ EVENTOS_2027[eventoActivo].modalidad }}</span>
            </div>
            <h3 class="preview-title">{{ EVENTOS_2027[eventoActivo].titulo }}</h3>
            <p class="preview-desc">{{ EVENTOS_2027[eventoActivo].descripcion }}</p>
            <div class="preview-actions">
              <a :href="INSTITUCION.lmsUrl" target="_blank" rel="noopener" class="cc-btn cc-btn-primary">
                Preinscripción 2027
              </a>
              <router-link to="/servicios" class="cc-btn cc-btn-outline">
                Solicitar brochure / convenio
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5 ÁREAS ESTATUTARIAS (GRILLA EDITORIAL LIMPIA) -->
  <section class="cc-section">
    <div class="cc-container">
      <div class="section-header-row">
        <div>
          <span class="cc-badge-green" style="margin-bottom:10px;">Estatuto Social · Art. 3</span>
          <h2 class="section-title">Cinco Áreas de Acción Colectiva</h2>
        </div>
        <router-link to="/institucional" class="cc-btn cc-btn-outline">
          Misión, Visión y Equipo &rarr;
        </router-link>
      </div>

      <div class="areas-editorial-grid">
        <article v-for="area in AREAS_ESTATUTARIAS" :key="area.id" class="area-item">
          <div class="area-header">
            <span class="area-num">{{ area.numero }}</span>
            <span class="area-art">{{ area.articulo }}</span>
          </div>
          <h3 class="area-title">{{ area.titulo }}</h3>
          <p class="area-desc">{{ area.resumen }}</p>
          <a v-if="area.externo" :href="INSTITUCION.lmsUrl" target="_blank" rel="noopener" class="area-link">
            {{ area.cta }} &rarr;
          </a>
          <router-link v-else :to="area.ruta" class="area-link">
            {{ area.cta }} &rarr;
          </router-link>
        </article>
      </div>
    </div>
  </section>

  <!-- REDES SOCIALES (LINKTREE) CON ESTÉTICA MINIMALISTA -->
  <section class="cc-section cc-section-warm">
    <div class="cc-container">
      <div class="section-header-row">
        <div>
          <span class="cc-badge-green" style="margin-bottom:10px;">Comunidad Digital</span>
          <h2 class="section-title">Canales Oficiales de CCOMUNES</h2>
        </div>
        <a href="https://linktr.ee/ccomunes" target="_blank" rel="noopener" class="cc-btn cc-btn-primary">
          Abrir Linktree Completo ↗
        </a>
      </div>

      <div class="social-grid">
        <a
          v-for="red in INSTITUCION.redes"
          :key="red.nombre"
          :href="red.url"
          target="_blank"
          rel="noopener"
          class="social-card"
        >
          <div class="social-tag">{{ red.tag }}</div>
          <div class="social-name">{{ red.nombre }}</div>
          <div class="social-handle">{{ red.usuario }} <span>↗</span></div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Cinta editorial horizontal de los 9 Ejes Temáticos */
.marquee-band {
  width: 100%;
  overflow: hidden;
  background: #FAF8F5;
  border-top: 1px solid #E4E4E7;
  border-bottom: 1px solid #E4E4E7;
  padding: 14px 0;
  white-space: nowrap;
}

.marquee-track {
  display: inline-flex;
  align-items: center;
  gap: 36px;
  width: max-content;
  animation: ccomunesMarquee 34s linear infinite;
}

.marquee-band:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
  color: #18181B;
}

.marquee-num {
  font-size: 0.78rem;
  font-weight: 800;
  color: #B45309;
  background: #FEF3C7;
  padding: 2px 7px;
  border-radius: 999px;
}

@keyframes ccomunesMarquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.hero-section {
  padding: clamp(48px, 6vw, 84px) 0;
  background: linear-gradient(180deg, #FAF8F5 0%, #FFFFFF 100%);
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: clamp(28px, 4vw, 52px);
  align-items: center;
}
.hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}
.hero-title {
  font-size: clamp(2.2rem, 4.4vw, 3.4rem);
  line-height: 1.08;
  font-weight: 700;
  margin: 0 0 18px;
}
.text-accent {
  color: #1B5E20;
}
.hero-lead {
  font-size: 1.05rem;
  color: #52525B;
  margin: 0 0 26px;
  max-width: 600px;
}
.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 36px;
}
.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding-top: 22px;
  border-top: 1px solid #E4E4E7;
}
.stat-num {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: #3E2723;
}
.stat-label {
  font-size: 0.78rem;
  color: #71717A;
}

/* Carrusel Editorial */
.carousel-stage {
  border-radius: 22px;
  padding: clamp(26px, 3vw, 36px);
  color: #FFFFFF;
  min-height: 340px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 24px 48px -16px rgba(27, 94, 32, 0.25);
  transition: background 0.5s ease;
}
.carousel-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.carousel-pill {
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}
.carousel-counter {
  font-family: var(--font-display);
  font-size: 0.85rem;
  opacity: 0.85;
}
.carousel-heading {
  color: #FFFFFF;
  font-size: 1.55rem;
  line-height: 1.22;
  margin: 0 0 12px;
}
.carousel-desc {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.95rem;
  margin: 0;
}
.carousel-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}
.carousel-dots {
  display: flex;
  gap: 8px;
}
.dot-btn {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: all 0.25s ease;
}
.dot-btn.active {
  width: 26px;
  background: #FFFFFF;
}
.carousel-arrows {
  display: flex;
  gap: 8px;
}
.arrow-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
  cursor: pointer;
  font-weight: 700;
  transition: background 0.2s ease;
}
.arrow-btn:hover {
  background: rgba(255, 255, 255, 0.28);
}

/* Marquee */
.marquee-item {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 600;
  color: #3F3F46;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.marquee-num {
  color: #B45309;
  font-size: 0.78rem;
  font-weight: 700;
}

/* Section Headers */
.section-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 36px;
}
.section-title {
  font-size: clamp(1.65rem, 3vw, 2.2rem);
  margin: 0;
}

/* Agenda 2027 Interactiva */
.agenda-2027-layout {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  align-items: start;
}
.agenda-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid #E4E4E7;
}
.agenda-row {
  display: flex;
  align-items: center;
  gap: 16px;
  text-align: left;
  padding: 16px 14px;
  background: transparent;
  border: none;
  border-bottom: 1px solid #E4E4E7;
  cursor: pointer;
  transition: all 0.2s ease;
}
.agenda-row:hover, .agenda-row.active {
  background: #FFFFFF;
  padding-left: 20px;
}
.agenda-num {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  color: #B45309;
}
.agenda-row-text {
  flex: 1;
}
.agenda-row-title {
  font-weight: 700;
  font-size: 0.95rem;
  color: #111827;
}
.agenda-row.active .agenda-row-title {
  color: #1B5E20;
}
.agenda-row-meta {
  font-size: 0.78rem;
  color: #71717A;
  margin-top: 2px;
}
.agenda-arrow {
  color: #A1A1AA;
  transition: transform 0.2s ease, color 0.2s ease;
}
.agenda-row.active .agenda-arrow {
  color: #1B5E20;
  transform: translateX(4px);
}

.preview-card {
  background: #FFFFFF;
  border: 1px solid #E4E4E7;
  border-radius: 20px;
  padding: 32px;
  position: sticky;
  top: 100px;
  box-shadow: 0 16px 36px -12px rgba(15, 23, 42, 0.08);
}
.preview-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.preview-modality {
  font-size: 0.8rem;
  font-weight: 700;
  color: #B45309;
}
.preview-title {
  font-size: 1.45rem;
  line-height: 1.25;
  margin: 0 0 14px;
}
.preview-desc {
  color: #52525B;
  font-size: 0.96rem;
  margin: 0 0 24px;
}
.preview-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* Áreas Estatutarias */
.areas-editorial-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 24px;
}
.area-item {
  border-top: 2px solid #111827;
  padding: 20px 4px 12px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease;
}
.area-item:hover {
  border-top-color: #1B5E20;
}
.area-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}
.area-num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.1rem;
  color: #1B5E20;
}
.area-art {
  font-size: 0.78rem;
  color: #71717A;
}
.area-title {
  font-size: 1.18rem;
  margin: 0 0 8px;
}
.area-desc {
  font-size: 0.9rem;
  color: #52525B;
  margin: 0 0 16px;
  flex: 1;
}
.area-link {
  font-weight: 700;
  font-size: 0.88rem;
  color: #1B5E20;
  text-decoration: none;
}
.area-link:hover {
  text-decoration: underline;
}

/* Redes Sociales */
.social-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 16px;
}
.social-card {
  background: #FFFFFF;
  border: 1px solid #E4E4E7;
  border-radius: 14px;
  padding: 20px 22px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
}
.social-card:hover {
  border-color: #1B5E20;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -10px rgba(27, 94, 32, 0.2);
}
.social-tag {
  font-size: 0.72rem;
  font-weight: 700;
  color: #B45309;
  text-transform: uppercase;
  margin-bottom: 4px;
}
.social-name {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 4px;
}
.social-handle {
  font-size: 0.88rem;
  font-weight: 600;
  color: #1B5E20;
  display: flex;
  justify-content: space-between;
}

@media (max-width: 920px) {
  .hero-grid, .agenda-2027-layout {
    grid-template-columns: 1fr;
  }
  .preview-card {
    position: static;
  }
}
</style>








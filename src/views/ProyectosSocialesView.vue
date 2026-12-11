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
  <!-- BLOQUE INTEGRADO: CAMPOS DE EXPERTISE Y LÍNEAS DE INTERÉS -->
  <section class="cc-section" style="background:#FAF8F5;border-top:1px solid #E2E8F0;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:28px;">
        <div style="max-width:800px;">
          <span class="cc-badge-green" style="margin-bottom:8px;">Capacidades Técnicas y Enfoque Territorial</span>
          <h2 style="font-size:1.7rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
            Campos de Expertise y Líneas de Interés
          </h2>
          <p style="color:#475569;margin:0;line-height:1.6;font-size:0.95rem;">
            Nuestras intervenciones, investigaciones y alianzas interinstitucionales integran rigor metodológico, perspectiva intercultural y acción situada en diez ámbitos estratégicos:
          </p>
        </div>
        <router-link
          to="/consultoria"
          style="display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:10px;border:1px solid #1B5E20;color:#1B5E20;font-weight:700;font-size:0.86rem;text-decoration:none;background:#FFFFFF;"
        >
          Explorar líneas de articulación →
        </router-link>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px;">
        <!-- 1. Salud Mental Comunitaria -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Salud Colectiva</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Salud Mental Comunitaria y Redes de Cuidado Colectivo
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Sistematización de prácticas en Centros de Salud Mental Comunitaria (CSMC), fortalecimiento de soportes familiares y barriales, y abordaje psicosocial comunitario en contextos urbanos, periurbanos y amazónicos.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Atención comunitaria, cuidado mutuo y territorio
          </div>
        </div>

        <!-- 2. IAP y Sistematización -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Metodología y Evidencia</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Investigación-Acción Participativa (IAP) y Sistematización de Experiencias
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Diseño y aplicación de diagnósticos participativos, cartografía social, evaluación cualitativa de procesos territoriales y producción de conocimiento situado junto a actores locales.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Producción de evidencia y aprendizaje colectivo
          </div>
        </div>

        <!-- 3. Juventudes, Adolescencias, Niñeces y Educación -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Ciclo de Vida y Educación</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Juventudes, Adolescencias, Niñeces y Procesos Educativos
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Trabajo socio-comunitario con perspectiva intercultural y participativa en entornos de educación formal (instituciones educativas y universidades) y educación no formal o comunitaria.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Protagonismo juvenil, interculturalidad y educación situada
          </div>
        </div>

        <!-- 4. Género, ESI y Autoorganización de Mujeres -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Equidad y Derechos</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Género, Educación Sexual Integral y Autoorganización de Mujeres
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Procesos formativos y comunitarios en educación sexual integral (ESI), prevención de violencias basadas en género y fortalecimiento de espacios de liderazgo y autoorganización de mujeres.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Autonomía, derechos sexuales y liderazgo femenino
          </div>
        </div>

        <!-- 5. Tejido Comunitario y Seguridad Alimentaria -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Organización de Base</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Tejido Comunitario, Seguridad Alimentaria y Autogestión
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Acompañamiento organizativo a ollas comunes, comités vecinales y redes lideradas por mujeres para la sostenibilidad del cuidado mutuo, la gestión comunitaria y la economía solidaria.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Sostenibilidad organizativa y economía solidaria
          </div>
        </div>

        <!-- 6. Creatividad y Emprendimientos Sociales -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Innovación Social</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Creatividad, Iniciativas y Emprendimientos Sociales Comunitarios
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Impulso a medios de vida, iniciativas culturales, arte comunitario y emprendimientos sociales con perspectiva de desarrollo comunitario, pertinencia local y generación de valor colectivo.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Arte comunitario, medios de vida y desarrollo local
          </div>
        </div>

        <!-- 7. Medio Ambiente y Saberes Comunitarios -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Ecología y Territorio</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Medio Ambiente, Saberes Comunitarios y Sostenibilidad Ecológica
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Revaloración de los saberes comunitarios en torno al cuidado del entorno, promoción de prácticas de sostenibilidad ecológica y acompañamiento psicosocial frente a dinámicas socioambientales.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Diálogo de saberes y sostenibilidad territorial
          </div>
        </div>

        <!-- 8. Movimientos Sociales y Reivindicación de Derechos -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Ciudadanía y Acción Colectiva</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Movimientos Sociales, Activismo y Reivindicación de Derechos
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Sistematización y fortalecimiento organizativo junto a colectivos ciudadanos, movimientos sociales y redes territoriales orientadas a la defensa de derechos individuales y colectivos.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Participación ciudadana e incidencia social
          </div>
        </div>

        <!-- 9. Desigualdades, Vulnerabilidad y Resiliencia -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Análisis Crítico y Soporte</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Desigualdades, Contextos de Vulnerabilidad y Resiliencia Comunitaria
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Comprensión e intervención situada frente a brechas estructurales y escenarios de vulnerabilidad, potenciando estrategias colectivas de afrontamiento y resiliencia comunitaria.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Justicia social y capacidades colectivas
          </div>
        </div>

        <!-- 10. Análisis de Políticas Públicas (Marco CEPLAN) -->
        <div class="cc-card" style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="cc-badge-green" style="margin-bottom:10px;">Gestión Pública y Formación</span>
            <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
              Análisis de Políticas Públicas y Capacidades Institucionales (Marco CEPLAN)
            </h3>
            <p style="font-size:0.86rem;color:#475569;line-height:1.55;margin:0 0 14px;">
              Revisión técnica y articulación territorial vinculada a las Políticas Nacionales de Salud Mental, Inclusión Social, Juventud, Niñez y Adolescencia y Prevención de la Violencia, junto con formación continua especializada.
            </p>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#1B5E20;border-top:1px solid #F1F5F9;padding-top:10px;">
            Enfoque: Políticas nacionales basadas en evidencia
          </div>
        </div>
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



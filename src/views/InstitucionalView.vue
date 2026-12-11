<script setup>
import { ref } from 'vue';
import { EQUIPO_SEED, EJES_TEMATICOS } from '../data/ccomunesData';

const equipo = ref(EQUIPO_SEED);
const volteadas = ref({});

function toggleCard(id) {
  volteadas.value[id] = !volteadas.value[id];
}
</script>

<template>
  <section style="padding:52px 0 36px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <span class="cc-badge-green" style="margin-bottom:10px;">Asociación Civil sin fines de lucro · Lima, Perú (2016–2026)</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Identidad Institucional, Estatuto y Equipo</h1>
      <p style="color:#475569;max-width:820px;margin:0;">
        Colectivo Comunitario de Egresados y Estudiantes de Psicología (CCOMUNES), constituido formalmente con domicilio en Av. Jaime Herrera Ardiles 337, Pueblo Libre, Lima, orientado a una praxis transformadora desde la Psicología Social-Comunitaria latinoamericana.
      </p>
    </div>
  </section>

  <!-- CONSEJO DIRECTIVO Y EQUIPO (ART. 26 DEL ESTATUTO Y ACTA DE CONSTITUCIÓN) -->
  <section class="cc-section">
    <div class="cc-container">
      <div style="margin-bottom:28px;">
        <span class="cc-badge-amber" style="margin-bottom:8px;">Consejo Directivo (Art. 26) y Asociados Fundadores</span>
        <h2 style="font-size:1.75rem;font-weight:800;margin:0 0 8px;">Consejo Directivo y Equipo Institucional</h2>
        <p style="color:#475569;max-width:820px;margin:0;">
          Haz clic o toca sobre cada tarjeta para voltearla y conocer la formación académica, cargo estatutario y trayectoria profesional de cada integrante.
        </p>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%, 260px), 1fr));gap:22px;">
        <div
          v-for="persona in equipo"
          :key="persona.id"
          class="flip-card"
          :class="{ 'is-flipped': volteadas[persona.id] }"
          @click="toggleCard(persona.id)"
        >
          <div class="flip-card-inner">
            <!-- CARA FRONTAL -->
            <div class="flip-card-front cc-card">
              <img
                :src="persona.foto"
                :alt="`${persona.nombre} - ${persona.cargo} CCOMUNES`"
                width="132"
                height="148"
                loading="lazy"
                style="width:132px;height:148px;border-radius:14px;object-fit:cover;margin:0 auto 14px;border:3px solid #E8F5E9;"
              />
              <h3 style="font-size:1.05rem;font-weight:800;margin:0 0 6px;color:#0F172A;line-height:1.25;">
                {{ persona.nombre }}
              </h3>
              <div style="font-size:0.84rem;font-weight:700;color:#1B5E20;margin-bottom:4px;">
                {{ persona.cargo }}
              </div>
              <div style="font-size:0.76rem;color:#64748B;margin-bottom:14px;">
                {{ persona.categoria }}
              </div>
              <span
                style="display:inline-flex;align-items:center;gap:4px;font-size:0.78rem;font-weight:600;color:#334155;background:#F1F5F9;padding:5px 12px;border-radius:999px;margin-top:auto;"
              >
                Ver perfil ↻
              </span>
            </div>

            <!-- CARA TRASERA (TRAYECTORIA COMPLETA) -->
            <div class="flip-card-back cc-card">
              <div style="font-size:0.73rem;font-weight:700;color:#1B5E20;text-transform:uppercase;margin-bottom:4px;">
                {{ persona.cargo }}
              </div>
              <h4 style="font-size:0.98rem;font-weight:800;margin:0 0 8px;color:#0F172A;">
                {{ persona.nombre }}
              </h4>
              <div
                v-if="persona.formacion"
                style="font-size:0.74rem;font-weight:600;color:#334155;background:#FAF8F5;border-left:3px solid #D97706;padding:6px 8px;border-radius:4px;margin-bottom:8px;text-align:left;"
              >
                {{ persona.formacion }}
              </div>
              <p style="font-size:0.79rem;color:#475569;line-height:1.45;margin:0;text-align:left;overflow-y:auto;flex:1;">
                {{ persona.bio }}
              </p>
              <span
                style="display:inline-flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:600;color:#1B5E20;margin-top:10px;"
              >
                Volver ↺
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FINES ESTATUTARIOS Y EJES DE ACCIÓN -->
  <section class="cc-section" style="background:#FAF8F5;border-top:1px solid #E2E8F0;">
    <div class="cc-container">
      <div style="margin-bottom:24px;">
        <span class="cc-badge-green" style="margin-bottom:8px;">Estatuto Institucional · Artículos 1 al 38</span>
        <h2 style="font-size:1.6rem;font-weight:800;margin:0 0 8px;">Fines Institucionales (Art. 3) y Líneas Temáticas</h2>
        <p style="color:#475569;max-width:820px;margin:0;">
          Órganos de gobierno: Asamblea General de Asociados (Art. 18) y Consejo Directivo integrado por Presidencia, Vicepresidencia, Secretaría y Tesorería (Art. 26).
        </p>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">
        <div v-for="eje in EJES_TEMATICOS" :key="eje.num" class="cc-card" style="padding:18px;">
          <div style="font-size:0.76rem;font-weight:800;color:#D97706;margin-bottom:4px;">EJE {{ eje.num }}</div>
          <h3 style="font-size:0.98rem;font-weight:700;margin:0 0 6px;color:#0F172A;">{{ eje.titulo }}</h3>
          <p style="font-size:0.84rem;color:#475569;margin:0;">{{ eje.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.flip-card {
  perspective: 1200px;
  height: 395px;
  cursor: pointer;
  user-select: none;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.55s cubic-bezier(0.25, 0.8, 0.25, 1);
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
}

.flip-card.is-flipped .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 22px 18px;
  /* Evita que el hover global de .cc-card choque con la rotación 3D */
  transform: translateZ(0);
}

.flip-card-front:hover,
.flip-card-back:hover {
  transform: none !important;
}

.flip-card-back {
  transform: rotateY(180deg);
  align-items: stretch;
  text-align: left;
}

.flip-card-back:hover {
  transform: rotateY(180deg) !important;
}

@media (max-width: 768px) {
  .top-bar, .topbar, .announcement-bar, .header-top, [class*="top-bar"], [class*="topbar"] {
    flex-wrap: nowrap !important;
    white-space: nowrap !important;
    overflow-x: auto !important;
    scrollbar-width: none;
    padding-top: 4px !important;
    padding-bottom: 4px !important;
    min-height: 30px !important;
    max-height: 36px !important;
    font-size: 0.72rem !important;
    gap: 8px !important;
  }
  .top-bar::-webkit-scrollbar, .topbar::-webkit-scrollbar, [class*="top-bar"]::-webkit-scrollbar {
    display: none;
  }
  .top-bar *, .topbar *, [class*="top-bar"] *, [class*="topbar"] * {
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }
}
</style>







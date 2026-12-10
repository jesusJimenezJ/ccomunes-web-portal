<script setup>
import { ref } from 'vue';
import { INSTITUCION, ESTRUCTURA_ORGANIZATIVA, EQUIPO_CCOMUNES, FINES_ESTATUTO, EVENTOS_PREVIOS } from '../data/ccomunesData';
import QueEsCcomunesVideo from '../components/QueEsCcomunesVideo.vue';

const volteadas = ref({});

function toggleTarjeta(id) {
  volteadas.value[id] = !volteadas.value[id];
}
</script>

<template>
  <!-- ENCABEZADO EN 2 COLUMNAS: TÍTULO INSTITUCIONAL + VIDEO ¿QUÉ ES CCOMUNES? -->
  <section style="padding:clamp(44px,6vw,68px) 0 44px;background:#FAF8F5;border-bottom:1px solid #E4E4E7;">
    <div class="cc-container inst-hero-grid">
      <div>
        <span class="cc-badge-anniversary" style="margin-bottom:12px;">{{ INSTITUCION.aniversario }}</span>
        <h1 style="font-size:clamp(1.9rem,3.6vw,2.45rem);font-weight:800;line-height:1.14;margin:0 0 14px;">
          Institucional: Nosotros, Gobernanza y Trayectoria
        </h1>
        <p style="color:#475569;font-size:1.02rem;line-height:1.6;margin:0 0 18px;">
          <strong>{{ INSTITUCION.nombreCompleto }} ({{ INSTITUCION.nombreCorto }})</strong> — Asociación civil sin fines de lucro fundada en Lima en 2016, comprometida con la Psicología Social-Comunitaria crítica y la transformación social.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <a href="#estructura" class="cc-btn cc-btn-primary">Conocer al Equipo</a>
          <a href="#estatuto" class="cc-btn cc-btn-outline">Fines Estatutarios (Art. 3)</a>
        </div>
      </div>

      <!-- Video-cápsula animada (32s) al lado del encabezado -->
      <div>
        <QueEsCcomunesVideo />
      </div>
      <div style="margin-top:18px;text-align:right;">
        <a
          href="https://drive.google.com/drive/folders/1JYxBFHkmhQFHP4MLP9FutE1DSfn4J4K-?usp=drive_link"
          target="_blank"
          rel="noopener"
          style="font-size:0.82rem;color:#1B5E20;font-weight:600;text-decoration:none;"
        >
          Ver galería fotográfica institucional del equipo en Google Drive ↗
        </a>
      </div>
    </div>
  </section>

  <!-- NOSOTROS, MISIÓN Y VISIÓN -->
  <section class="cc-section">
    <div class="cc-container">
      <div class="cc-card" style="margin-bottom:28px;background:#F8FAFC;">
        <span class="cc-badge-green" style="align-self:flex-start;margin-bottom:10px;">Nosotros</span>
        <h2 style="font-size:1.6rem;margin:0 0 10px;">¿Quiénes somos?</h2>
        <p style="color:#475569;font-size:0.98rem;margin:0;">
          Somos un colectivo intergeneracional de egresados y estudiantes de psicología fundado en Lima en 2016. Nos constituimos como Asociación Civil sin fines de lucro con domicilio legal en Pueblo Libre, Lima, articulando la rigurosidad académica con el compromiso territorial, el apoyo mutuo y la autogestión comunitaria.
        </p>
      </div>

      <div class="cc-grid-2">
        <div class="cc-card" style="border-top:4px solid #1B5E20;">
          <span style="font-size:0.78rem;font-weight:800;color:#1B5E20;text-transform:uppercase;margin-bottom:8px;">Propósito Institucional</span>
          <h3 style="font-size:1.3rem;margin:0 0 10px;">Misión</h3>
          <p style="color:#475569;font-size:0.95rem;margin:0;">{{ INSTITUCION.mision }}</p>
        </div>
        <div class="cc-card" style="border-top:4px solid #B45309;">
          <span style="font-size:0.78rem;font-weight:800;color:#B45309;text-transform:uppercase;margin-bottom:8px;">Horizonte 2026–2030</span>
          <h3 style="font-size:1.3rem;margin:0 0 10px;">Visión</h3>
          <p style="color:#475569;font-size:0.95rem;margin:0;">{{ INSTITUCION.vision }}</p>
        </div>
      </div>
      <div style="margin-top:18px;text-align:right;">
        <a
          href="https://drive.google.com/drive/folders/1JYxBFHkmhQFHP4MLP9FutE1DSfn4J4K-?usp=drive_link"
          target="_blank"
          rel="noopener"
          style="font-size:0.82rem;color:#1B5E20;font-weight:600;text-decoration:none;"
        >
          Ver galería fotográfica institucional del equipo en Google Drive ↗
        </a>
      </div>
    </div>
  </section>

  <!-- ESTRUCTURA ORGANIZATIVA Y EQUIPO INTERACTIVO -->
  <section id="estructura" class="cc-section cc-section-warm">
    <div class="cc-container">
      <div style="max-width:740px;margin-bottom:32px;">
        <span class="cc-badge-green" style="margin-bottom:10px;">Gobernanza Horizontal · Art. 3 inc. e)</span>
        <h2 style="font-size:1.85rem;font-weight:800;margin:0 0 8px;">Estructura Organizativa</h2>
        <p style="color:#475569;margin:0;">Nuestra organización combina la institucionalidad estatutaria de una Asociación Civil con el trabajo horizontal en comisiones temáticas.</p>
      </div>

      <div class="cc-grid-3" style="margin-bottom:44px;">
        <div v-for="est in ESTRUCTURA_ORGANIZATIVA" :key="est.cargo" class="cc-card">
          <div style="font-size:0.78rem;font-weight:700;color:#B45309;margin-bottom:6px;">{{ est.nivel }}</div>
          <h3 style="font-size:1.15rem;margin:0 0 8px;">{{ est.cargo }}</h3>
          <p style="font-size:0.92rem;color:#475569;margin:0;">{{ est.descripcion }}</p>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
        <div>
          <h3 style="font-size:1.5rem;font-weight:800;margin:0 0 4px;">Integrantes de CCOMUNES</h3>
          <p style="font-size:0.9rem;color:#475569;margin:0;">Haz clic o toca sobre cada fotografía para voltear la tarjeta y conocer el rol y trayectoria de cada integrante.</p>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:22px;">
        <div
          v-for="miembro in EQUIPO_CCOMUNES"
          :key="miembro.id"
          class="flip-card"
          :class="{ flipped: volteadas[miembro.id] }"
          @click="toggleTarjeta(miembro.id)"
        >
          <div class="flip-card-inner">
            <div class="flip-card-front">
              <img :src="miembro.foto" :alt="miembro.nombre" class="member-photo" />
              <div style="font-weight:800;font-size:1.02rem;line-height:1.25;color:#0F172A;margin-bottom:4px;">{{ miembro.nombre }}</div>
              <div style="font-size:0.82rem;color:#1B5E20;font-weight:600;margin-bottom:10px;">{{ miembro.cargo }}</div>
              <span style="font-size:0.74rem;color:#64748B;background:#F1F5F9;padding:4px 10px;border-radius:999px;">
                Ver perfil ↻
              </span>
            </div>

            <div class="flip-card-back">
              <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#FDE68A;margin-bottom:6px;">
                Integrante CCOMUNES
              </span>
              <h4 style="font-size:1.25rem;font-weight:800;margin:0 0 6px;color:#FFFFFF;">{{ miembro.nombre }}</h4>
              <div style="font-size:0.83rem;font-weight:600;color:#BBF7D0;margin-bottom:12px;">{{ miembro.comision }}</div>
              <p style="font-size:0.84rem;line-height:1.45;color:#F8FAFC;margin:0 0 12px;">{{ miembro.bio }}</p>
              <a
                v-if="miembro.linkedin"
                :href="miembro.linkedin"
                target="_blank"
                rel="noopener"
                @click.stop
                style="display:inline-flex;align-items:center;gap:6px;background:#FFFFFF;color:#1B5E20;font-weight:700;font-size:0.78rem;padding:6px 12px;border-radius:999px;text-decoration:none;margin-bottom:10px;"
              >
                Perfil LinkedIn ↗
              </a>
              <span
                v-else
                style="display:inline-block;background:rgba(255,255,255,0.14);color:#ECFDF5;font-size:0.74rem;font-weight:600;padding:5px 11px;border-radius:999px;margin-bottom:10px;"
              >
                Consejo Directivo · CCOMUNES
              </span>
              <span style="margin-top:auto;font-size:0.74rem;color:#ECFDF5;opacity:0.85;">
                Volver a la foto ↺
              </span>
            </div>
          </div>
        </div>
      </div>
      <div style="margin-top:18px;text-align:right;">
        <a
          href="https://drive.google.com/drive/folders/1JYxBFHkmhQFHP4MLP9FutE1DSfn4J4K-?usp=drive_link"
          target="_blank"
          rel="noopener"
          style="font-size:0.82rem;color:#1B5E20;font-weight:600;text-decoration:none;"
        >
          Ver galería fotográfica institucional del equipo en Google Drive ↗
        </a>
      </div>
    </div>
  </section>

  <!-- EVENTOS PREVIOS (2016 - 2026) -->
  <section id="eventos-previos" class="cc-section">
    <div class="cc-container">
      <div style="max-width:740px;margin-bottom:32px;">
        <span class="cc-badge-anniversary" style="margin-bottom:10px;">Memoria Académica y Comunitaria</span>
        <h2 style="font-size:1.85rem;font-weight:800;margin:0 0 8px;">Eventos Previos y Trayectoria Formativa (2016–2026)</h2>
        <p style="color:#475569;margin:0;">Recorrido de seminarios, escuelas de verano, jornadas internacionales y cursos realizados en alianza con universidades y centros de investigación.</p>
      </div>

      <div class="cc-grid-3">
        <article v-for="(ev, i) in EVENTOS_PREVIOS" :key="i" class="cc-card">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
            <span class="cc-badge-green">{{ ev.anio }}</span>
            <span style="font-size:0.78rem;font-weight:700;color:#B45309;">{{ ev.tipo }}</span>
          </div>
          <h3 style="font-size:1.08rem;margin:0 0 10px;">{{ ev.titulo }}</h3>
          <div style="margin-top:auto;padding-top:10px;border-top:1px solid #F1F5F9;font-size:0.85rem;color:#475569;font-weight:600;">
            {{ ev.alianza }}
          </div>
        </article>
      </div>
      <div style="margin-top:18px;text-align:right;">
        <a
          href="https://drive.google.com/drive/folders/1JYxBFHkmhQFHP4MLP9FutE1DSfn4J4K-?usp=drive_link"
          target="_blank"
          rel="noopener"
          style="font-size:0.82rem;color:#1B5E20;font-weight:600;text-decoration:none;"
        >
          Ver galería fotográfica institucional del equipo en Google Drive ↗
        </a>
      </div>
    </div>
  </section>

  <!-- FINES ESTATUTARIOS (ART. 3) -->
  <section id="estatuto" class="cc-section cc-section-subtle">
    <div class="cc-container">
      <h2 style="font-size:1.75rem;font-weight:800;margin:0 0 24px;">Fines Estatutarios (Artículo 3 del Estatuto Social)</h2>
      <div style="display:grid;gap:14px;">
        <div v-for="fin in FINES_ESTATUTO" :key="fin.inciso" class="cc-card">
          <div style="font-size:0.8rem;font-weight:700;color:#B45309;margin-bottom:4px;">{{ fin.inciso }}</div>
          <h3 style="font-size:1.1rem;margin:0 0 6px;">{{ fin.titulo }}</h3>
          <p style="font-size:0.92rem;color:#475569;margin:0;">{{ fin.detalle }}</p>
        </div>
      </div>
      <div style="margin-top:18px;text-align:right;">
        <a
          href="https://drive.google.com/drive/folders/1JYxBFHkmhQFHP4MLP9FutE1DSfn4J4K-?usp=drive_link"
          target="_blank"
          rel="noopener"
          style="font-size:0.82rem;color:#1B5E20;font-weight:600;text-decoration:none;"
        >
          Ver galería fotográfica institucional del equipo en Google Drive ↗
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.inst-hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: clamp(24px, 4vw, 44px);
  align-items: center;
}

@media (max-width: 920px) {
  .inst-hero-grid {
    grid-template-columns: 1fr;
  }
}

.flip-card {
  background-color: transparent;
  height: 365px;
  perspective: 1000px;
  cursor: pointer;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1);
  transform-style: preserve-3d;
}

.flip-card.flipped .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 14px;
  padding: 22px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}

.flip-card-front {
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
}

.flip-card-back {
  background: linear-gradient(145deg, #1B5E20 0%, #2E7D32 100%);
  color: #FFFFFF;
  transform: rotateY(180deg);
}

.member-photo {
  width: 175px;
  height: 175px;
  object-fit: cover;
  border-radius: 14px;
  margin-bottom: 14px;
  border: 2px solid #E2E8F0;
  background: #FAF8F5;
}
</style>



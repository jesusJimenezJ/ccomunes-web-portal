<script setup>
import { INSTITUCION } from '../data/ccomunesData';

defineProps({
  contexto: {
    type: String,
    default: 'Observatorio y Mapeo en PSC',
  },
});
</script>

<template>
  <div class="rec-banner">
    <div class="rec-left">
      <div class="rec-pill">
        <span class="rec-dot"></span>
        <span>REC · ESPACIO DE MEMORIA Y VOCES TERRITORIALES</span>
      </div>

      <h3 class="rec-title">Participa en una entrevista a tu organización</h3>
      <p class="rec-desc">
        Documentamos y difundimos las experiencias, luchas, metodologías y procesos organizativos de colectivos comunitarios, cátedras y grupos de investigación en Psicología Social y Comunitaria ({{ contexto }}).
      </p>

      <!-- Ondas de audio animadas -->
      <div class="soundwave" aria-hidden="true">
        <span v-for="n in 18" :key="n" class="wave-bar" :style="{ animationDelay: `${(n % 6) * 0.14}s` }"></span>
        <span class="wave-label">Grabación abierta · Convocatoria permanente 2026–2027</span>
      </div>
    </div>

    <div class="rec-actions">
      <a
        :href="`${INSTITUCION.whatsappUrl}?text=${encodeURIComponent('Hola CCOMUNES, deseamos participar en una entrevista para visibilizar nuestra organización en ' + contexto)}`"
        target="_blank"
        rel="noopener"
        class="cc-btn cc-btn-primary"
      >
        Postular a entrevista &rarr;
      </a>
    </div>
  </div>
</template>

<style scoped>
.rec-banner {
  margin-top: 48px;
  background: linear-gradient(135deg, #FAF8F5 0%, #F0FDF4 100%);
  border: 1px solid #BBF7D0;
  border-radius: 20px;
  padding: clamp(24px, 3.5vw, 36px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
  box-shadow: 0 14px 32px -14px rgba(27, 94, 32, 0.16);
}

.rec-left {
  max-width: 680px;
}

.rec-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #FFFFFF;
  border: 1px solid #FECACA;
  color: #B91C1C;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  margin-bottom: 12px;
}

.rec-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #DC2626;
  box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.6);
  animation: recPulse 1.5s infinite;
}

@keyframes recPulse {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.65); }
  70% { transform: scale(1.05); box-shadow: 0 0 0 8px rgba(220, 38, 38, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); }
}

.rec-title {
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2.5vw, 1.7rem);
  margin: 0 0 8px;
  color: #111827;
}

.rec-desc {
  color: #3F3F46;
  font-size: 0.94rem;
  margin: 0 0 16px;
}

.soundwave {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 26px;
}

.wave-bar {
  width: 3px;
  height: 8px;
  border-radius: 999px;
  background: #1B5E20;
  animation: eqWave 1.1s ease-in-out infinite alternate;
}

@keyframes eqWave {
  0% { height: 6px; opacity: 0.45; }
  100% { height: 22px; opacity: 1; }
}

.wave-label {
  margin-left: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #1B5E20;
}

.rec-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 210px;
}
</style>

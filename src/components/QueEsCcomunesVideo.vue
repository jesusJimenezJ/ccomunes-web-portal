<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { EJES_TEMATICOS } from '../data/ccomunesData';

const duracionTotal = 35; // 35 segundos exactos
const segundoActual = ref(0);
const reproduciendo = ref(true);
const audioActivo = ref(true);
const primerCicloCompletado = ref(false);
const ultimaEscenaSonora = ref(-1);

let intervalo = null;
let audioCtx = null;
let masterGain = null;
let oscBase = null;
let oscSub = null;
let filterNode = null;

const areasAccion = [
  { palabra: 'Consultorías', altura: '14px' },
  { palabra: 'Proyectos', altura: '32px' },
  { palabra: 'Formación', altura: '20px' },
  { palabra: 'Investigación', altura: '36px' },
  { palabra: 'Incidencia', altura: '16px' },
];

const indiceEscena = computed(() => {
  const t = segundoActual.value;
  if (t < 5.5) return 1;
  if (t < 12.5) return 2;
  if (t < 20.0) return 3;
  if (t < 27.5) return 4;
  return 5;
});

const porcentaje = computed(() => Math.min(100, (segundoActual.value / duracionTotal) * 100));

function formatoTiempo(seg) {
  const s = Math.floor(seg);
  return `00:${s < 10 ? '0' + s : s}`;
}

function dispararTransicionSonora(escena) {
  if (!audioCtx || !masterGain || primerCicloCompletado.value || !audioActivo.value || !reproduciendo.value) return;
  if (audioCtx.state !== 'running') return;

  const now = audioCtx.currentTime;
  const frecuenciasFiltro = { 1: 110, 2: 155, 3: 125, 4: 210, 5: 280 };
  if (filterNode) {
    filterNode.frequency.cancelScheduledValues(now);
    filterNode.frequency.linearRampToValueAtTime(frecuenciasFiltro[escena] || 150, now + 0.9);
  }

  const hitOsc = audioCtx.createOscillator();
  const hitGain = audioCtx.createGain();
  const notasEscena = {
    1: 55.0,
    2: 65.41,
    3: 49.0,
    4: 73.42,
    5: 82.41,
  };

  hitOsc.type = escena === 5 ? 'triangle' : 'sine';
  hitOsc.frequency.setValueAtTime(notasEscena[escena] || 55, now);
  hitOsc.frequency.exponentialRampToValueAtTime(32.7, now + 1.4);

  hitGain.gain.setValueAtTime(0.001, now);
  hitGain.gain.linearRampToValueAtTime(escena === 5 ? 0.24 : 0.18, now + 0.08);
  hitGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.6);

  hitOsc.connect(hitGain);
  hitGain.connect(masterGain);
  hitOsc.start(now);
  hitOsc.stop(now + 1.65);
}

function iniciarAudio() {
  if (primerCicloCompletado.value || !audioActivo.value) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      oscBase = audioCtx.createOscillator();
      oscSub = audioCtx.createOscillator();
      filterNode = audioCtx.createBiquadFilter();

      oscBase.type = 'sawtooth';
      oscBase.frequency.setValueAtTime(36.71, audioCtx.currentTime);
      oscSub.type = 'sine';
      oscSub.frequency.setValueAtTime(55.0, audioCtx.currentTime);

      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(120, audioCtx.currentTime);

      oscBase.connect(filterNode);
      oscSub.connect(filterNode);
      filterNode.connect(masterGain);

      oscBase.start();
      oscSub.start();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + 0.8);
  } catch {
    // noop
  }
}

function silenciarAudioDefinitivo() {
  audioActivo.value = false;
  if (audioCtx && masterGain) {
    try {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 1.1);
      setTimeout(() => {
        if (audioCtx) {
          audioCtx.close();
          audioCtx = null;
        }
      }, 1200);
    } catch {
      // noop
    }
  }
}

function togglePlay() {
  reproduciendo.value = !reproduciendo.value;
  if (reproduciendo.value && !primerCicloCompletado.value && audioActivo.value) {
    iniciarAudio();
  } else if (!reproduciendo.value && audioCtx && masterGain) {
    masterGain.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  }
}

function toggleAudioManual() {
  if (primerCicloCompletado.value) {
    primerCicloCompletado.value = false;
    audioActivo.value = true;
    ultimaEscenaSonora.value = -1;
    iniciarAudio();
    return;
  }
  if (audioActivo.value) {
    silenciarAudioDefinitivo();
  } else {
    audioActivo.value = true;
    ultimaEscenaSonora.value = -1;
    iniciarAudio();
  }
}

function desbloquearAudio() {
  if (!primerCicloCompletado.value && audioActivo.value && (!audioCtx || audioCtx.state === 'suspended')) {
    iniciarAudio();
    dispararTransicionSonora(indiceEscena.value);
  }
}

onMounted(() => {
  iniciarAudio();
  window.addEventListener('pointerdown', desbloquearAudio, { once: true });

  intervalo = setInterval(() => {
    if (!reproduciendo.value) return;

    if (segundoActual.value < duracionTotal) {
      segundoActual.value = +(segundoActual.value + 0.1).toFixed(1);

      if (indiceEscena.value !== ultimaEscenaSonora.value) {
        ultimaEscenaSonora.value = indiceEscena.value;
        dispararTransicionSonora(indiceEscena.value);
      }

      if (!primerCicloCompletado.value && audioActivo.value && audioCtx && masterGain && segundoActual.value >= 32.5) {
        masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.5);
      }
    } else {
      if (!primerCicloCompletado.value) {
        primerCicloCompletado.value = true;
        silenciarAudioDefinitivo();
      }
      segundoActual.value = 0;
      ultimaEscenaSonora.value = -1;
    }
  }, 100);
});

onUnmounted(() => {
  if (intervalo) clearInterval(intervalo);
  window.removeEventListener('pointerdown', desbloquearAudio);
  silenciarAudioDefinitivo();
});
</script>

<template>
  <div class="trailer-shell" @click="desbloquearAudio" aria-label="¿Qué es CCOMUNES?">
    <!-- Barra superior Cinemascope -->
    <div class="letterbox-bar top-bar">
      <span class="rec-dot"></span>
      <span class="timecode">{{ formatoTiempo(segundoActual) }} / 00:{{ duracionTotal }}</span>
    </div>

    <!-- Escenario Negro -->
    <div class="cinema-stage">
      <transition name="clean-dissolve" mode="out-in">
        <!-- ESCENA 1: SOLO LA PREGUNTA -->
        <div v-if="indiceEscena === 1" key="escena-1" class="scene-center">
          <h2 class="pregunta-titulo">¿Qué es CCOMUNES?</h2>
        </div>

        <!-- ESCENA 2: PAISAJE DE MONTAÑAS CURVAS EN PENUMBRA DE BAJO CONTRASTE + RESPUESTA -->
        <div v-else-if="indiceEscena === 2" key="escena-2" class="scene-paisaje">
          <p class="respuesta-texto">
            Somos un Colectivo Comunitario de Egresados y Estudiantes de Psicología comprometidos con la transformación social.
          </p>

          <svg class="montanas-svg" viewBox="0 0 600 155" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="mistHorizon" cx="50%" cy="68%" r="55%">
                <stop offset="0%" stop-color="#D6D3D1" stop-opacity="0.14" />
                <stop offset="60%" stop-color="#78716C" stop-opacity="0.05" />
                <stop offset="100%" stop-color="#000000" stop-opacity="0" />
              </radialGradient>
              <filter id="mistBlur" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="2.5" />
              </filter>
            </defs>

            <!-- Neblina suave tras las cumbres -->
            <ellipse cx="300" cy="96" rx="260" ry="58" fill="url(#mistHorizon)" filter="url(#mistBlur)" />

            <!-- Cordillera lejana (sombra difusa) -->
            <path
              d="M-20 155 L-20 112 C45 64, 115 62, 185 104 C250 42, 330 38, 405 98 C470 58, 535 66, 620 110 L620 155 Z"
              fill="#070708"
              stroke="rgba(214, 211, 209, 0.14)"
              stroke-width="1"
            />

            <!-- Cordillera media (montañas curvas) -->
            <path
              d="M-20 155 L-20 124 C65 82, 145 84, 225 122 C305 64, 395 66, 480 118 C535 92, 575 94, 620 122 L620 155 Z"
              fill="#040405"
              stroke="rgba(214, 211, 209, 0.22)"
              stroke-width="1.15"
            />

            <!-- Loma frontal curva en negro profundo -->
            <path
              d="M-20 155 L-20 136 C110 102, 230 108, 340 134 C445 108, 535 110, 620 134 L620 155 Z"
              fill="#010102"
              stroke="rgba(214, 211, 209, 0.18)"
              stroke-width="1"
            />
          </svg>
        </div>

        <!-- ESCENA 3: DILUIDO EN LA OSCURIDAD + NUESTROS EJES TEMÁTICOS -->
        <div v-else-if="indiceEscena === 3" key="escena-3" class="scene-center">
          <h3 class="escena-heading">Nuestros ejes temáticos</h3>
          <div class="ejes-cloud">
            <span v-for="eje in EJES_TEMATICOS" :key="eje.num" class="eje-chip">
              {{ eje.titulo }}
            </span>
          </div>
        </div>

        <!-- ESCENA 4: ÁREAS DE ACCIÓN SOBRE PAISAJE DE MONTAÑAS CURVAS EN BAJO CONTRASTE -->
        <div v-else-if="indiceEscena === 4" key="escena-4" class="scene-paisaje">
          <h3 class="escena-heading" style="margin-top:6px;">Áreas de acción</h3>

          <div class="areas-montana-stage">
            <!-- Palabras distribuidas sobre las cumbres -->
            <div class="areas-words-row">
              <span
                v-for="item in areasAccion"
                :key="item.palabra"
                class="area-cumbre-tag"
                :style="{ marginBottom: item.altura }"
              >
                {{ item.palabra }}
              </span>
            </div>

            <!-- Paisaje de montañas curvas de fondo en muy bajo contraste -->
            <svg class="montanas-areas-svg" viewBox="0 0 600 125" fill="none" aria-hidden="true">
              <defs>
                <radialGradient id="mistRidge" cx="50%" cy="60%" r="55%">
                  <stop offset="0%" stop-color="#D6D3D1" stop-opacity="0.13" />
                  <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="300" cy="74" rx="265" ry="48" fill="url(#mistRidge)" />
              <path
                d="M-20 125 L-20 88 C55 34, 130 36, 200 82 C275 20, 355 22, 430 78 C495 36, 550 42, 620 86 L620 125 Z"
                fill="#050506"
                stroke="rgba(214, 211, 209, 0.22)"
                stroke-width="1.1"
              />
              <path
                d="M-20 125 L-20 104 C95 66, 205 70, 310 102 C415 64, 515 68, 620 102 L620 125 Z"
                fill="#020203"
                stroke="rgba(214, 211, 209, 0.16)"
                stroke-width="1"
              />
            </svg>
          </div>
        </div>

        <!-- ESCENA 5: LOGO MÁS GRANDE + FRASE DEBAJO A LA MITAD DE TAMAÑO + DESVANECIDO A NEGRO TOTAL -->
        <div v-else key="escena-5" class="scene-cierre" :class="{ 'fade-black-end': segundoActual >= 32.8 }">
          <div class="cierre-logo-wrap">
            <img src="/logo-10.webp" alt="CCOMUNES" class="cierre-logo" width="56" height="56" />
          </div>
          <p class="cierre-frase">
            Formando pensamiento crítico y con acción colectiva
          </p>
        </div>
      </transition>
    </div>

    <!-- Barra inferior Cinemascope + Controles mínimos -->
    <div class="letterbox-bar bottom-bar">
      <div class="progress-track">
        <div class="progress-bar" :style="{ width: porcentaje + '%' }"></div>
      </div>
      <div class="controls-row">
        <button @click.stop="togglePlay" class="ctrl-btn">
          {{ reproduciendo ? '❚❚' : '▶' }}
        </button>
        <button @click.stop="toggleAudioManual" class="ctrl-btn">
          {{ audioActivo && !primerCicloCompletado ? '🔊' : '🔇' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.trailer-shell {
  background: #000000;
  color: #FFFFFF;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #18181B;
  box-shadow: 0 24px 54px -12px rgba(0, 0, 0, 0.78);
  display: flex;
  flex-direction: column;
  user-select: none;
}

.letterbox-bar {
  background: #000000;
  padding: 9px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 5;
}

.top-bar {
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.rec-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #DC2626;
  animation: recBlink 1.5s infinite;
}

@keyframes recBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
}

.timecode {
  font-family: monospace;
  font-size: 0.74rem;
  color: #71717A;
}

.cinema-stage {
  position: relative;
  height: 280px;
  background: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 24px 0;
  overflow: hidden;
}

.scene-center {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-bottom: 20px;
}

/* Escena 1: Solo la pregunta */
.pregunta-titulo {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3.2vw, 2.3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #FFFFFF;
  margin: 0;
  animation: slowZoom 5.5s ease-out forwards;
}

/* Escena 2 y Escena 4: Paisaje de montañas curvas */
.scene-paisaje {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  padding-top: 6px;
}

.respuesta-texto {
  font-size: clamp(0.95rem, 1.75vw, 1.1rem);
  font-weight: 500;
  line-height: 1.45;
  color: #E4E4E7;
  max-width: 500px;
  margin: 0;
  z-index: 2;
}

.montanas-svg {
  width: calc(100% + 48px);
  margin-left: -24px;
  margin-right: -24px;
  height: 150px;
  display: block;
}

/* Escena 3: Ejes temáticos */
.escena-heading {
  font-family: var(--font-display);
  font-size: 1.24rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #E4E4E7;
  margin: 0 0 14px;
}

.ejes-cloud {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
  max-width: 540px;
}

.eje-chip {
  font-size: 0.74rem;
  font-weight: 600;
  color: #D4D4D8;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 5px 10px;
  border-radius: 999px;
}

/* Escena 4: Áreas de acción sobre montañas curvas */
.areas-montana-stage {
  position: relative;
  width: calc(100% + 48px);
  margin-left: -24px;
  margin-right: -24px;
  height: 170px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.areas-words-row {
  position: relative;
  z-index: 3;
  display: flex;
  justify-content: space-evenly;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0 18px;
  margin-bottom: -48px;
}

.area-cumbre-tag {
  background: rgba(244, 244, 245, 0.92);
  color: #09090B;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 800;
  padding: 5px 10px;
  border-radius: 5px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.9);
  white-space: nowrap;
}

.montanas-areas-svg {
  width: 100%;
  height: 125px;
  display: block;
}

/* Escena 5: Logo grande arriba + frase debajo a la mitad + desvanecido a negro total */
.scene-cierre {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 12px;
  padding-bottom: 20px;
  transition: opacity 1.8s ease;
  opacity: 1;
}

.scene-cierre.fade-black-end {
  opacity: 0;
}

.cierre-logo-wrap {
  width: 146px;
  height: 146px;
  border-radius: 50%;
  background: #FFFFFF;
  padding: 7px;
  box-shadow: 0 0 36px rgba(255, 255, 255, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
}

.cierre-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 50%;
}

.cierre-frase {
  font-family: var(--font-body);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: #D4D4D8;
  margin: 0;
  max-width: 420px;
}

/* Controles inferiores */
.bottom-bar {
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  gap: 12px;
}

.progress-track {
  flex: 1;
  height: 3px;
  background: #18181B;
  border-radius: 999px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: #D4D4D8;
  transition: width 0.1s linear;
}

.controls-row {
  display: flex;
  gap: 6px;
}

.ctrl-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #A1A1AA;
  border-radius: 4px;
  padding: 3px 8px;
  font-size: 0.7rem;
  cursor: pointer;
}

.ctrl-btn:hover {
  border-color: #FFFFFF;
  color: #FFFFFF;
}

@keyframes slowZoom {
  0% { transform: scale(0.96); }
  100% { transform: scale(1.03); }
}

.clean-dissolve-enter-active,
.clean-dissolve-leave-active {
  transition: opacity 0.65s ease, transform 0.65s ease;
}

.clean-dissolve-enter-from {
  opacity: 0;
  transform: scale(1.02);
}

.clean-dissolve-leave-to {
  opacity: 0;
  transform: scale(0.98);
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








<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const baseUrl = import.meta.env.BASE_URL;

const visible = ref(true);
const brillando = ref(false);
const mensaje = ref('');
const despide = ref(false);

let timerBrillo = null;
let timerMensaje = null;
let timerOcultar = null;

const varianteActual = computed(() => {
  const path = route.path || '/';
  if (path.startsWith('/biblioteca')) {
    return {
      imagen: `${baseUrl}ccomi-biblioteca.webp`,
      saludo: 'Hola, bienvenid@ a la Biblioteca'
    };
  }
  if (path.startsWith('/repositorio')) {
    return {
      imagen: `${baseUrl}ccomi-repositorio.webp`,
      saludo: 'Hola, bienvenid@ al Repositorio'
    };
  }
  if (path.startsWith('/mapeo-peru') || path.startsWith('/mapeo-psc')) {
    return {
      imagen: `${baseUrl}ccomi-territorio.webp`,
      saludo: 'Hola, bienvenid@ a Mapeo en PSC'
    };
  }
  if (path.startsWith('/observatorio')) {
    return {
      imagen: `${baseUrl}ccomi-territorio.webp`,
      saludo: 'Hola, bienvenid@ al Observatorio'
    };
  }
  if (path.startsWith('/proyectos-sociales')) {
    return {
      imagen: `${baseUrl}ccomi-proyectos.webp`,
      saludo: 'Hola, bienvenid@ a Proyectos Sociales'
    };
  }
  if (path.startsWith('/servicios') || path.startsWith('/consultoria')) {
    return {
      imagen: `${baseUrl}ccomi-consultoria.webp`,
      saludo: 'Hola, bienvenid@ a Consultoría'
    };
  }
  if (path.startsWith('/institucional')) {
    return {
      imagen: `${baseUrl}ccomi-institucional.webp`,
      saludo: 'Hola, bienvenid@ a Institucional'
    };
  }
  if (path.startsWith('/incidencia')) {
    return {
      imagen: `${baseUrl}ccomi-incidencia.webp`,
      saludo: 'Hola, bienvenid@ a Incidencia'
    };
  }
  if (path.startsWith('/formacion') || path.startsWith('/aula-virtual')) {
    return {
      imagen: `${baseUrl}ccomi-formacion.webp`,
      saludo: 'Hola, bienvenid@ al Aula Virtual'
    };
  }
  return {
    imagen: `${baseUrl}ccomi.webp`,
    saludo: 'Hola, bienvenid@ a CCOMUNES'
  };
});

function onImgError(e) {
  e.target.src = `${baseUrl}ccomi.webp`;
}

function limpiarTimers() {
  if (timerBrillo) clearTimeout(timerBrillo);
  if (timerMensaje) clearTimeout(timerMensaje);
  if (timerOcultar) clearTimeout(timerOcultar);
}

function activarSaludo(texto, duracionMensaje = 3000) {
  limpiarTimers();
  despide.value = false;
  mensaje.value = texto;
  brillando.value = true;

  timerBrillo = setTimeout(() => {
    brillando.value = false;
  }, 1500);

  timerMensaje = setTimeout(() => {
    mensaje.value = '';
  }, duracionMensaje);
}

onMounted(() => {
  if (visible.value) {
    activarSaludo(varianteActual.value.saludo, 3200);
  }
});

watch(
  () => route.fullPath,
  () => {
    if (visible.value) {
      activarSaludo(varianteActual.value.saludo, 3200);
    }
  }
);

function saludar() {
  if (despide.value) return;
  activarSaludo(varianteActual.value.saludo, 2400);
}

function cerrarMascota(e) {
  e.stopPropagation();
  limpiarTimers();
  brillando.value = false;
  despide.value = true;
  mensaje.value = '¡Nos vemos!';

  timerOcultar = setTimeout(() => {
    visible.value = false;
    mensaje.value = '';
    despide.value = false;
  }, 1100);
}

function reaparecerMascota() {
  if (visible.value && !despide.value) return;
  visible.value = true;
  activarSaludo('¡Hola de nuevo!');
}

onUnmounted(() => {
  limpiarTimers();
});
</script>

<template>
  <div
    class="ccomi-dock"
    :class="{ 'is-hidden-zone': !visible }"
    @dblclick="reaparecerMascota"
    :title="!visible ? 'Haz doble clic aquí para llamar a Ccomi' : ''"
  >
    <transition name="ccomi-pop">
      <div v-if="visible" class="ccomi-wrapper" :class="{ 'is-farewell': despide }">
        <transition name="bubble-fade">
          <div v-if="mensaje" class="ccomi-bubble" role="status" aria-live="polite">
            {{ mensaje }}
          </div>
        </transition>

        <button
          v-if="!despide"
          type="button"
          class="ccomi-close"
          @click="cerrarMascota"
          title="Ocultar mascota"
          aria-label="Ocultar mascota"
        >
          &times;
        </button>

        <button
          type="button"
          class="ccomi-btn"
          :class="{ 'is-glowing': brillando }"
          @click="saludar"
          title="Haz clic para saludar a Ccomi"
          aria-label="Mascota virtual de CCOMUNES"
        >
          <img
            :src="varianteActual.imagen"
            @error="onImgError"
            alt="Ccomi - Mascota virtual de CCOMUNES"
            class="ccomi-img"
            draggable="false"
          />
        </button>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.ccomi-dock {
  position: fixed;
  bottom: 24px;
  left: 24px;
  z-index: 55;
  width: 72px;
  height: 72px;
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  user-select: none;
}

.ccomi-dock.is-hidden-zone {
  cursor: pointer;
}

.ccomi-wrapper {
  position: relative;
  width: 68px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.ccomi-wrapper.is-farewell {
  opacity: 0.72;
  transform: scale(0.92);
}

.ccomi-btn {
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
  width: 68px;
  height: 68px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), filter 0.3s ease;
  animation: ccomi-float 3.6s ease-in-out infinite;
}

.ccomi-btn:hover {
  transform: translateY(-3px) scale(1.06);
}

.ccomi-btn:active {
  transform: scale(0.95);
}

.ccomi-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 6px 14px rgba(15, 23, 42, 0.18));
  transition: filter 0.3s ease, transform 0.3s ease;
}

.ccomi-btn.is-glowing {
  animation: ccomi-shine-pulse 1.5s ease-in-out;
}

.ccomi-btn.is-glowing .ccomi-img {
  filter:
    drop-shadow(0 0 10px rgba(250, 204, 21, 0.95))
    drop-shadow(0 0 22px rgba(74, 222, 128, 0.85))
    brightness(1.14);
}

.ccomi-close {
  position: absolute;
  top: -4px;
  right: -4px;
  z-index: 2;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid #E4E4E7;
  background: #FFFFFF;
  color: #52525B;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.14);
  opacity: 0.85;
  transition: opacity 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.ccomi-close:hover {
  opacity: 1;
  background: #FEE2E2;
  color: #B91C1C;
  border-color: #FECACA;
  transform: scale(1.1);
}

.ccomi-bubble {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  white-space: nowrap;
  background: #FFFFFF;
  color: #1B5E20;
  border: 1.5px solid #BBF7D0;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 14px 14px 14px 4px;
  box-shadow: 0 10px 22px -6px rgba(15, 23, 42, 0.18);
  pointer-events: none;
}

.ccomi-bubble::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 14px;
  border-width: 6px;
  border-style: solid;
  border-color: #FFFFFF transparent transparent transparent;
}

@keyframes ccomi-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes ccomi-shine-pulse {
  0% { transform: scale(1); }
  20% { transform: scale(1.14) rotate(-4deg); }
  45% { transform: scale(1.12) rotate(4deg); }
  70% { transform: scale(1.08) rotate(-2deg); }
  100% { transform: scale(1) rotate(0deg); }
}

.ccomi-pop-enter-active,
.ccomi-pop-leave-active {
  transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.ccomi-pop-enter-from,
.ccomi-pop-leave-to {
  opacity: 0;
  transform: scale(0.75) translateY(10px);
}

.bubble-fade-enter-active,
.bubble-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.bubble-fade-enter-from,
.bubble-fade-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.94);
}

@media (max-width: 600px) {
  .ccomi-dock {
    bottom: calc(20px + env(safe-area-inset-bottom, 0px));
    left: 14px;
    width: 60px;
    height: 60px;
  }
  .ccomi-wrapper,
  .ccomi-btn {
    width: 56px;
    height: 56px;
  }
  .ccomi-bubble {
    font-size: 0.75rem;
    padding: 5px 10px;
  }
}
</style>

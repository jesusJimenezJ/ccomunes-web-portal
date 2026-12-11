<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { INSTITUCION } from '../data/ccomunesData';

const mostrarSubir = ref(false);

function onScroll() {
  mostrarSubir.value = window.scrollY > 420;
}

function subirArriba() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <div class="floating-dock">
    <button
      v-show="mostrarSubir"
      @click="subirArriba"
      class="float-btn top-btn"
      title="Volver arriba"
      aria-label="Volver arriba"
    >
      &uarr;
    </button>

    <a
      :href="INSTITUCION.whatsappUrl"
      target="_blank"
      rel="noopener"
      class="float-btn wa-btn"
      title="Escribir a CCOMUNES por WhatsApp"
    >
      <span class="wa-dot"></span>
      <span>WhatsApp CCOMUNES</span>
    </a>
  </div>
</template>

<style scoped>
.floating-dock {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 55;
  display: flex;
  align-items: center;
  gap: 10px;
}

.float-btn {
  border: none;
  border-radius: 999px;
  font-family: inherit;
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 10px 25px -6px rgba(15, 23, 42, 0.22);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.float-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px -6px rgba(15, 23, 42, 0.28);
}

.top-btn {
  width: 40px;
  height: 40px;
  justify-content: center;
  background: #FFFFFF;
  color: #111827;
  border: 1px solid #E4E4E7;
  font-size: 1rem;
}

.wa-btn {
  background: #1B5E20;
  color: #FFFFFF;
  padding: 11px 18px;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.wa-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ADE80;
  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.28);
}

@media (max-width: 600px) {
  .floating-dock {
    bottom: calc(20px + env(safe-area-inset-bottom, 0px));
    right: 14px;
    gap: 8px;
    max-width: calc(100vw - 28px);
  }
  .wa-btn {
    padding: 10px 14px;
    font-size: 0.82rem;
    line-height: 1.2;
  }
  .scroll-top-btn,
  .top-btn {
    width: 38px;
    height: 38px;
  }
}
</style>

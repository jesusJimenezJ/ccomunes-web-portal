<script setup>
import { ref, onMounted } from 'vue';

const emit = defineEmits(['finished']);
const fase = ref(1);
const saliendo = ref(false);

function cerrarIntro() {
  if (saliendo.value) return;
  saliendo.value = true;
  setTimeout(() => {
    emit('finished');
  }, 650);
}

onMounted(() => {
  setTimeout(() => { fase.value = 2; }, 1050);
  setTimeout(() => { fase.value = 3; }, 2450);
  setTimeout(() => { cerrarIntro(); }, 4200);
});
</script>

<template>
  <div class="intro-overlay" :class="{ 'intro-exit': saliendo }" role="dialog" aria-label="Bienvenida CCOMUNES 10 años">
    <!-- Ondas orgánicas de fondo -->
    <div class="organic-ring ring-1"></div>
    <div class="organic-ring ring-2"></div>
    <div class="organic-ring ring-3"></div>

    <div class="intro-stage">
      <!-- Emblema oficial real 10 años -->
      <div class="logo-reveal" :class="{ 'is-visible': fase >= 1 }">
        <div class="logo-frame">
          <img src="/logo-10.webp" alt="Logo oficial CCOMUNES 10 años" class="intro-logo-img" width="56" height="56" />
        </div>
      </div>

      <!-- Narrativa cinemática -->
      <div class="story-lines">
        <div class="story-tag" :class="{ 'is-visible': fase >= 1 }">
          LIMA · PERÚ · 2016 — 2026
        </div>

        <h2 class="story-headline" :class="{ 'is-visible': fase >= 2 }">
          Conocimiento Crítico.<br />
          <span class="highlight-green">Acción Colectiva.</span>
        </h2>

        <p class="story-sub" :class="{ 'is-visible': fase >= 3 }">
          10 años co-construyendo Psicología Social-Comunitaria junto a territorios y organizaciones.
        </p>
      </div>

      <!-- Barra de progreso tipo reel -->
      <div class="reel-progress">
        <div class="reel-bar"></div>
      </div>
    </div>

    <button @click="cerrarIntro" class="skip-btn">
      Entrar al portal &rarr;
    </button>
  </div>
</template>

<style scoped>
.intro-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: radial-gradient(circle at 50% 42%, #FFFFFF 0%, #FAF8F5 65%, #F1EDE4 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease;
}

.intro-overlay.intro-exit {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
}

.organic-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(27, 94, 32, 0.12);
  pointer-events: none;
  animation: pulseExpand 4s ease-out infinite;
}
.ring-1 { width: 340px; height: 340px; }
.ring-2 { width: 580px; height: 580px; animation-delay: 0.7s; border-color: rgba(217, 119, 6, 0.14); }
.ring-3 { width: 860px; height: 860px; animation-delay: 1.4s; }

@keyframes pulseExpand {
  0% { transform: scale(0.92); opacity: 0.2; }
  50% { transform: scale(1.03); opacity: 0.7; }
  100% { transform: scale(0.92); opacity: 0.2; }
}

.intro-stage {
  position: relative;
  z-index: 2;
  max-width: 680px;
  padding: 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo-reveal {
  opacity: 0;
  transform: scale(0.84) translateY(16px);
  transition: all 0.75s cubic-bezier(0.22, 1, 0.36, 1);
  margin-bottom: 22px;
}
.logo-reveal.is-visible {
  opacity: 1;
  transform: scale(1) translateY(0);
}

.logo-frame {
  width: 176px;
  height: 176px;
  border-radius: 50%;
  background: #FFFFFF;
  padding: 12px;
  box-shadow: 0 20px 44px -12px rgba(62, 39, 35, 0.18), 0 0 0 1px rgba(217, 119, 6, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}

.intro-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 50%;
}

.story-tag {
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: #B45309;
  margin-bottom: 12px;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.55s ease;
}
.story-tag.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.story-headline {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.8vw, 3.1rem);
  font-weight: 700;
  line-height: 1.08;
  color: #3E2723;
  margin: 0 0 14px;
  opacity: 0;
  transform: translateY(18px);
  transition: all 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.story-headline.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.highlight-green {
  color: #1B5E20;
}

.story-sub {
  font-size: 1rem;
  color: #52525B;
  max-width: 500px;
  margin: 0 auto 28px;
  opacity: 0;
  transform: translateY(14px);
  transition: all 0.6s ease;
}
.story-sub.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.reel-progress {
  width: 220px;
  height: 4px;
  background: #E4E4E7;
  border-radius: 999px;
  overflow: hidden;
}
.reel-bar {
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, #D97706, #1B5E20);
  transform-origin: left;
  animation: progressFill 4.1s linear forwards;
}

@keyframes progressFill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.skip-btn {
  position: absolute;
  bottom: 28px;
  right: 32px;
  background: #FFFFFF;
  border: 1px solid #D4D4D8;
  color: #3E2723;
  padding: 9px 18px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  transition: all 0.2s ease;
}
.skip-btn:hover {
  border-color: #1B5E20;
  color: #1B5E20;
  transform: translateY(-1px);
}
</style>






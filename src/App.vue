<script setup>
import { ref, provide, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
import IntroSplash from './components/IntroSplash.vue';
import FloatingActions from './components/FloatingActions.vue';
import CcomiMascot from './components/CcomiMascot.vue';

const router = useRouter();
const INTRO_STORAGE_KEY = 'ccomunes_intro_visto_v1';

function debeMostrarIntroInicial() {
  if (typeof window === 'undefined') return false;
  if (navigator.webdriver) return false;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

const mostrarIntro = ref(debeMostrarIntroInicial());
const progresoScroll = ref(0);

function finalizarIntro() {
  mostrarIntro.value = false;
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // Ignorar si sessionStorage está restringido
  }
}

function reproducirIntro() {
  mostrarIntro.value = true;
}

function actualizarProgreso() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progresoScroll.value = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
}

provide('reproducirIntro', reproducirIntro);

onMounted(() => {
  window.addEventListener('scroll', actualizarProgreso, { passive: true });
  // Compatibilidad con enlaces antiguos tipo /ccomunes-web-portal/#/biblioteca
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    const targetRoute = window.location.hash.slice(1);
    router.replace(targetRoute);
  }
});
onUnmounted(() => window.removeEventListener('scroll', actualizarProgreso));
</script>

<template>
  <IntroSplash v-if="mostrarIntro" @finished="finalizarIntro" />

  <!-- Barra fina de progreso de lectura -->
  <div class="reading-bar" :style="{ width: progresoScroll + '%' }"></div>

  <div style="min-height:100vh;display:flex;flex-direction:column;">
    <Navbar />
    <main style="flex:1;">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <Footer />
    <CcomiMascot />
    <FloatingActions />
  </div>
</template>

<style>
.reading-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #D97706, #1B5E20);
  z-index: 100;
  transition: width 0.1s ease-out;
  pointer-events: none;
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.26s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

<style>
@media (max-width: 960px) {
  header nav,
  .cc-nav-links {
    flex-wrap: wrap !important;
    gap: 6px !important;
    justify-content: flex-start !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
  }

  header nav a,
  .cc-nav-links a {
    font-size: 0.82rem !important;
    padding: 6px 10px !important;
    background: #F8FAFC;
    border-radius: 8px;
  }
}

@media (max-width: 640px) {
  header > div:first-child .cc-container,
  .cc-topbar .cc-container {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 6px !important;
    font-size: 0.75rem !important;
  }

  header .cc-container {
    flex-wrap: wrap !important;
    gap: 10px !important;
  }
}
</style>

<style>
@media (max-width: 768px) {
  header {
    max-width: 100vw !important;
    overflow-x: hidden !important;
  }
  header a[href*="aula"],
  header .cc-aula-btn {
    display: none !important;
  }
}
</style>

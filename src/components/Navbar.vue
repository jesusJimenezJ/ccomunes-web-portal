<script setup>
import { ref, watch, inject } from 'vue';
import { useRoute } from 'vue-router';
import { INSTITUCION } from '../data/ccomunesData';

const route = useRoute();
const menuAbierto = ref(false);
const reproducirIntro = inject('reproducirIntro', null);

watch(() => route.path, () => {
  menuAbierto.value = false;
});

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/institucional', label: 'Institucional' },
  { to: '/proyectos-sociales', label: 'Proyectos Sociales' },
  { to: '/observatorio', label: 'Observatorio' },
  { to: '/mapeo-peru', label: 'Mapeo en PSC' },
  { to: '/repositorio', label: 'Repositorio' },
  { to: '/biblioteca', label: 'Biblioteca' },
  { to: '/servicios', label: 'Consultoría' },
];
</script>

<template>
  <div class="top-strip">
    <div class="cc-container top-strip-inner">
      <span>CCOMUNES portal web</span>
      <div class="top-strip-links">
        <button v-if="reproducirIntro" @click="reproducirIntro" class="replay-btn">
          &#9654; Ver presentación
        </button>
        <a href="https://linktr.ee/ccomunes" target="_blank" rel="noopener" class="linktree-pill">
          Linktree Oficial ↗
        </a>
        <span class="hide-sm">{{ INSTITUCION.correo }}</span>
      </div>
    </div>
  </div>

  <header class="main-header">
    <div class="cc-container header-inner">
      <router-link to="/" class="brand-link">
        <img src="/logo-10.webp" alt="CCOMUNES 10 Años" class="brand-logo-real" width="56" height="56" />
        <div>
          <div class="brand-title">ccomunes</div>
          <div class="brand-sub">10 Años · Psicología Comunitaria</div>
        </div>
      </router-link>

      <nav class="desktop-nav" aria-label="Navegación principal">
        <router-link v-for="item in links" :key="item.to" :to="item.to" class="nav-item">
          {{ item.label }}
        </router-link>
      </nav>

      <div class="header-actions">
        <a :href="INSTITUCION.lmsUrl" target="_blank" rel="noopener" class="cc-btn cc-btn-primary lms-cta">
          Aula Virtual &rarr;
        </a>
        <button
          @click="menuAbierto = !menuAbierto"
          class="mobile-toggle"
          :aria-expanded="menuAbierto"
          aria-label="Abrir menú"
        >
          <span v-if="!menuAbierto">&#9776;</span>
          <span v-else>&#10005;</span>
        </button>
      </div>
    </div>

    <div v-if="menuAbierto" class="mobile-drawer">
      <div class="cc-container mobile-drawer-inner">
        <router-link v-for="item in links" :key="item.to" :to="item.to" class="mobile-nav-item">
          {{ item.label }}
        </router-link>
        <a :href="INSTITUCION.lmsUrl" target="_blank" rel="noopener" class="cc-btn cc-btn-primary" style="margin-top:8px;width:100%;">
          Ingresar al Aula Virtual (LMS) &rarr;
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.top-strip {
  background: #1B5E20;
  color: #ECFDF5;
  font-size: 0.76rem;
  padding: 7px 0;
}
.top-strip-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.top-strip-links {
  display: flex;
  align-items: center;
  gap: 14px;
}
.replay-btn {
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #FFFFFF;
  font-family: inherit;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 10px;
  border-radius: 999px;
  cursor: pointer;
}
.replay-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}
.linktree-pill {
  color: #FDE68A;
  font-weight: 700;
  text-decoration: none;
}

.main-header {
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #E4E4E7;
  position: sticky;
  top: 0;
  z-index: 60;
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 78px;
  gap: 16px;
}
.brand-link {
  display: flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
  flex-shrink: 0;
}
.brand-logo-real {
  width: 48px;
  height: 48px;
  object-fit: contain;
  border-radius: 50%;
  background: #FFFFFF;
  border: 1px solid #E4E4E7;
  padding: 2px;
}
.brand-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.34rem;
  color: #3E2723;
  line-height: 1;
  letter-spacing: -0.03em;
}
.brand-sub {
  font-size: 0.62rem;
  font-weight: 700;
  color: #B45309;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 3px;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-item {
  text-decoration: none;
  color: #52525B;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 7px 11px;
  border-radius: 999px;
  transition: all 0.18s ease;
  white-space: nowrap;
}
.nav-item:hover {
  color: #111827;
  background: #F4F4F5;
}
.nav-item.router-link-active {
  color: #1B5E20;
  background: #F0FDF4;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.lms-cta {
  padding: 9px 16px;
  font-size: 0.83rem;
}
.mobile-toggle {
  display: none;
  background: #F4F4F5;
  border: 1px solid #E4E4E7;
  border-radius: 10px;
  width: 40px;
  height: 40px;
  font-size: 1.15rem;
  cursor: pointer;
  color: #111827;
}
.mobile-drawer {
  background: #FFFFFF;
  border-bottom: 1px solid #E4E4E7;
  padding: 16px 0 24px;
}
.mobile-drawer-inner {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mobile-nav-item {
  text-decoration: none;
  color: #111827;
  font-weight: 600;
  padding: 10px 14px;
  border-radius: 10px;
}
.mobile-nav-item.router-link-active {
  background: #F0FDF4;
  color: #1B5E20;
}

@media (max-width: 1120px) {
  .desktop-nav { display: none; }
  .mobile-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}
@media (max-width: 768px) {
  .lms-cta { display: none; }
  .brand-sub { display: none; }
  .top-strip { font-size: 0.7rem; }
}
@media (max-width: 680px) {
  .hide-sm { display: none; }
}

@media (max-width: 768px) {
  .top-strip {
    flex-wrap: nowrap !important;
    white-space: nowrap !important;
    overflow-x: auto !important;
    scrollbar-width: none;
    padding-top: 4px !important;
    padding-bottom: 4px !important;
    min-height: 28px !important;
    max-height: 34px !important;
    font-size: 0.72rem !important;
    gap: 8px !important;
  }
  .top-strip::-webkit-scrollbar {
    display: none;
  }
  .top-strip > *, .top-strip-links {
    flex-wrap: nowrap !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    gap: 6px !important;
  }
  .top-strip .replay-btn, .top-strip .linktree-pill {
    padding: 2px 8px !important;
    font-size: 0.7rem !important;
  }
}
</style>








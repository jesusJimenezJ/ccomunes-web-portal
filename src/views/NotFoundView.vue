<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <section class="cc-section" style="background:#FAF8F5;min-height:60vh;display:flex;align-items:center;">
    <div class="cc-container" style="max-width:680px;text-align:center;">
      <span class="cc-badge-amber" style="margin-bottom:12px;">Error 404 · Página no encontrada</span>
      <h1 style="font-size:clamp(1.9rem,3.6vw,2.6rem);font-weight:800;margin:0 0 12px;color:#0F172A;">
        La ruta solicitada no está disponible
      </h1>
      <p style="color:#475569;font-size:1rem;margin:0 0 26px;">
        Es posible que el enlace haya cambiado tras nuestra actualización de direcciones web. Puedes continuar explorando las secciones principales del portal de CCOMUNES:
      </p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
        <RouterLink to="/" class="cc-btn cc-btn-primary">Ir al Inicio</RouterLink>
        <RouterLink to="/institucional" class="cc-btn cc-btn-outline">Institucional</RouterLink>
        <RouterLink to="/repositorio" class="cc-btn cc-btn-outline">Repositorio</RouterLink>
        <RouterLink to="/biblioteca" class="cc-btn cc-btn-outline">Biblioteca</RouterLink>
      </div>
    </div>
  </section>
</template>

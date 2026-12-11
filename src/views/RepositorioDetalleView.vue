<script setup>
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { getPublicacionPorSlug, PUBLICACIONES_CON_SLUG } from '../utils/seoConfig';

const route = useRoute();

const publicacion = computed(() => getPublicacionPorSlug(route.params.slug));

const relacionadas = computed(() => {
  if (!publicacion.value) return [];
  return PUBLICACIONES_CON_SLUG.filter((p) => p.id !== publicacion.value.id).slice(0, 3);
});

function getDownloadUrl(url) {
  if (!url) return '';
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
  const docMatch = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docMatch) return `https://docs.google.com/document/d/${docMatch[1]}/export?format=pdf`;
  return url;
}

function getPreviewUrl(url) {
  if (!url) return '';
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
  const docMatch = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docMatch) return `https://docs.google.com/document/d/${docMatch[1]}/preview`;
  return url;
}
</script>

<template>
  <div v-if="publicacion">
    <section style="padding:44px 0 34px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
      <div class="cc-container">
        <nav aria-label="Ruta de navegación" style="font-size:0.84rem;color:#64748B;margin-bottom:16px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <RouterLink to="/" style="color:#1B5E20;text-decoration:none;font-weight:600;">Inicio</RouterLink>
          <span>/</span>
          <RouterLink to="/repositorio" style="color:#1B5E20;text-decoration:none;font-weight:600;">Repositorio</RouterLink>
          <span>/</span>
          <span style="color:#475569;">Ficha de publicación</span>
        </nav>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="cc-badge-green">{{ publicacion.tipo }}</span>
          <span class="cc-badge-amber">{{ publicacion.eje }}</span>
          <span style="font-size:0.84rem;color:#64748B;font-weight:600;">Año {{ publicacion.anio }}</span>
        </div>

        <h1 style="font-size:clamp(1.65rem,3.2vw,2.25rem);font-weight:800;margin:0 0 14px;line-height:1.22;color:#0F172A;">
          {{ publicacion.titulo }}
        </h1>

        <p style="font-size:0.95rem;font-weight:700;color:#1B5E20;margin:0;">
          {{ publicacion.autores }}
        </p>
      </div>
    </section>

    <section class="cc-section">
      <div class="cc-container" style="display:grid;gap:28px;">
        <article class="cc-card" style="padding:28px;">
          <h2 style="font-size:1.2rem;font-weight:800;margin:0 0 10px;color:#0F172A;">Resumen y contexto institucional</h2>
          <p style="font-size:1rem;line-height:1.65;color:#334155;margin:0 0 22px;">
            {{ publicacion.resumen }}
          </p>

          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            <a
              v-if="publicacion.archivoUrl"
              :href="getDownloadUrl(publicacion.archivoUrl)"
              target="_blank"
              rel="noopener"
              class="cc-btn cc-btn-primary"
            >
              Descargar documento original ↓
            </a>
            <a
              v-if="publicacion.archivoUrl"
              :href="publicacion.archivoUrl"
              target="_blank"
              rel="noopener"
              class="cc-btn cc-btn-outline"
            >
              Abrir en Google Drive ↗
            </a>
            <RouterLink to="/repositorio" class="cc-btn cc-btn-outline">
              &larr; Volver al Repositorio
            </RouterLink>
          </div>
        </article>

        <div v-if="publicacion.archivoUrl" class="cc-card" style="padding:0;overflow:hidden;">
          <div style="padding:14px 20px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;font-size:0.86rem;font-weight:700;color:#334155;">
            Vista previa del documento
          </div>
          <iframe
            :src="getPreviewUrl(publicacion.archivoUrl)"
            :title="`Vista previa: ${publicacion.titulo}`"
            style="width:100%;height:640px;border:0;display:block;"
            loading="lazy"
          ></iframe>
        </div>

        <div v-if="relacionadas.length">
          <h2 style="font-size:1.3rem;font-weight:800;margin:0 0 16px;color:#0F172A;">Otras publicaciones del Repositorio CCOMUNES</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">
            <article v-for="rel in relacionadas" :key="rel.id" class="cc-card" style="display:flex;flex-direction:column;">
              <span class="cc-badge-green" style="align-self:flex-start;margin-bottom:8px;">{{ rel.tipo }} · {{ rel.anio }}</span>
              <h3 style="font-size:1rem;font-weight:700;margin:0 0 8px;color:#0F172A;">{{ rel.titulo }}</h3>
              <p style="font-size:0.85rem;color:#475569;margin:0 0 14px;flex:1;">{{ rel.resumen }}</p>
              <RouterLink :to="`/repositorio/${rel.slug}`" style="font-size:0.86rem;font-weight:700;color:#1B5E20;text-decoration:none;">
                Leer ficha completa &rarr;
              </RouterLink>
            </article>
          </div>
        </div>
      </div>
    </section>
  </div>

  <section v-else class="cc-section">
    <div class="cc-container" style="text-align:center;max-width:620px;">
      <h1 style="font-size:1.9rem;font-weight:800;margin:0 0 12px;">Publicación no encontrada</h1>
      <p style="color:#475569;margin:0 0 22px;">El enlace solicitado no corresponde a una ficha registrada en el repositorio institucional.</p>
      <RouterLink to="/repositorio" class="cc-btn cc-btn-primary">Ir al Repositorio CCOMUNES</RouterLink>
    </div>
  </section>
</template>

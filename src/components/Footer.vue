<script setup>
import { ref } from 'vue';
import { INSTITUCION } from '../data/ccomunesData';
import ColaboraModal from './ColaboraModal.vue';

const mostrarColabora = ref(false);

const direccionLegal =
  INSTITUCION?.direccion || 'Av. Jaime Herrera Ardiles 337, Pueblo Libre, Lima, Perú';
const whatsappNumero =
  INSTITUCION?.whatsappDisplay || '+51 976 968 901';
const whatsappLink =
  INSTITUCION?.whatsappUrl || 'https://wa.me/51976968901';
const canalWhatsappLink =
  INSTITUCION?.canalWhatsapp ||
  INSTITUCION?.redes?.canalWhatsapp ||
  'https://whatsapp.com/channel/0029VbEVorbJkK73c7U4NK3c';
const linkedinLink =
  INSTITUCION?.linkedin ||
  INSTITUCION?.redes?.linkedin ||
  'https://www.linkedin.com/in/ccomunes/';
</script>

<template>
  <footer style="padding-bottom:74px;background:#FAF8F5;border-top:1px solid #E4E4E7;color:#18181B;">
    <div class="cc-container" style="padding:52px 24px 36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:32px;">
      <!-- Marca y Estatuto -->
      <div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <img
            src="/logo-10.webp"
            alt="Logo 10 años CCOMUNES"
            style="width:46px;height:46px;object-fit:contain;border-radius:50%;background:#FFFFFF;border:1px solid #E4E4E7;padding:2px;"
          / width="56" height="56">
          <div>
            <div style="font-family:var(--font-display);font-weight:800;font-size:1.15rem;color:#3E2723;">ccomunes</div>
            <div style="font-size:0.72rem;font-weight:700;color:#B45309;">10 AÑOS · 2016 — 2026</div>
          </div>
        </div>
        <p style="font-size:0.86rem;color:#52525B;margin:0 0 12px;">
          Asociación Civil sin fines de lucro — Colectivo Comunitario de Egresados y Estudiantes de Psicología.
        </p>
        <p style="font-size:0.8rem;color:#71717A;margin:0;">
          Domicilio legal: {{ direccionLegal }}
        </p>
      </div>

      <!-- Navegación Institucional -->
      <div>
        <h4 style="font-family:var(--font-display);font-size:0.95rem;margin:0 0 12px;">Institucional</h4>
        <ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px;font-size:0.86rem;">
          <li><RouterLink to="/institucional" style="color:#52525B;text-decoration:none;">Nosotros, Misión y Visión</RouterLink></li>
          <li><RouterLink to="/institucional#estructura" style="color:#52525B;text-decoration:none;">Estructura Organizativa y Equipo</RouterLink></li>
          <li><RouterLink to="/institucional#eventos-previos" style="color:#52525B;text-decoration:none;">Eventos Previos (2016–2026)</RouterLink></li>
          <li><RouterLink to="/proyectos-sociales" style="color:#52525B;text-decoration:none;">Proyectos Sociales</RouterLink></li>
        </ul>
      </div>

      <!-- Plataformas de Conocimiento -->
      <div>
        <h4 style="font-family:var(--font-display);font-size:0.95rem;margin:0 0 12px;">Conocimiento y Territorio</h4>
        <ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px;font-size:0.86rem;">
          <li><RouterLink to="/observatorio" style="color:#52525B;text-decoration:none;">Observatorio Comunitario</RouterLink></li>
          <li><RouterLink to="/mapeo-peru" style="color:#52525B;text-decoration:none;">Mapeo en PSC</RouterLink></li>
          <li><RouterLink to="/repositorio" style="color:#52525B;text-decoration:none;">Repositorio de Publicaciones Propias</RouterLink></li>
          <li><RouterLink to="/biblioteca" style="color:#52525B;text-decoration:none;">Biblioteca Comunitaria Abierta</RouterLink></li>
        </ul>
      </div>

                  <!-- Redes Oficiales (con el mismo formato visual en todas las redes) -->
      <div>
        <h4 style="font-family:var(--font-display);font-size:0.95rem;margin:0 0 12px;">Redes Oficiales</h4>
        <div class="footer-redes-grid">
          <a href="https://www.facebook.com/Ccomunes" target="_blank" rel="noopener" title="Facebook: /Ccomunes" aria-label="Facebook" class="footer-red-btn" style="color:#1877F2;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
          </a>
          <a href="https://www.instagram.com/ccomunes.oficial" target="_blank" rel="noopener" title="Instagram: @ccomunes.oficial" aria-label="Instagram" class="footer-red-btn" style="color:#E1306C;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
          </a>
          <a href="https://www.tiktok.com/@colectivo.ccomunes" target="_blank" rel="noopener" title="TikTok: @colectivo.ccomunes" aria-label="TikTok" class="footer-red-btn" style="color:#0F172A;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg>
          </a>
          <a href="https://www.youtube.com/@colectivoccomunes8536" target="_blank" rel="noopener" title="YouTube: CCOMUNES Psicología" aria-label="YouTube" class="footer-red-btn" style="color:#DC2626;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          </a>
          <a :href="linkedinLink" target="_blank" rel="noopener" title="LinkedIn: /in/ccomunes" aria-label="LinkedIn" class="footer-red-btn" style="color:#0A66C2;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
          </a>
          <a :href="canalWhatsappLink" target="_blank" rel="noopener" title="Canal Oficial WhatsApp" aria-label="Canal WhatsApp" class="footer-red-btn" style="color:#15803D;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/></svg>
          </a>
        </div>
      </div>
    </div>

    <!-- Barra inferior: Izquierda (Colabora con nosotros) | Centro (Creado y Diseñado por CCOMUNES ©) | Derecha (Ingresar al Aula Virtual) -->
    <div style="border-top:1px solid #E4E4E7;padding:18px 0;font-size:0.82rem;color:#71717A;">
      <div class="cc-container footer-bottom-grid">
        <div class="footer-col-left">
          <button
            type="button"
            @click="mostrarColabora = true"
            class="footer-link-action"
          >
            Colabora con nosotros &rarr;
          </button>
        </div>

        <div class="footer-col-center">
          Creado y Diseñado por CCOMUNES &copy;
        </div>

        <div class="footer-col-right">
          <a
            :href="INSTITUCION.lmsUrl"
            target="_blank"
            rel="noopener"
            class="footer-link-action"
          >
            Ingresar al Aula Virtual (LMS) &rarr;
          </a>
        </div>
      </div>
    </div>

    <ColaboraModal :abierto="mostrarColabora" @cerrar="mostrarColabora = false" />
  </footer>
</template>

<style scoped>
.footer-bottom-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
}

.footer-col-left {
  display: flex;
  justify-content: flex-start;
}

.footer-col-center {
  text-align: center;
  font-weight: 600;
  color: #52525B;
}

.footer-col-right {
  display: flex;
  justify-content: flex-end;
}

.footer-link-action {
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 700;
  color: #1B5E20;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: opacity 0.2s ease;
}

.footer-link-action:hover {
  opacity: 0.78;
  text-decoration: underline;
}

@media (max-width: 720px) {
  .footer-bottom-grid {
    grid-template-columns: 1fr;
    text-align: center;
    justify-items: center;
  }
  .footer-col-left,
  .footer-col-right {
    justify-content: center;
  }
}
.footer-redes-grid {
  display: grid !important;
  grid-template-columns: repeat(3, 38px) !important;
  gap: 10px !important;
  align-items: center;
}
.footer-red-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.04);
  transition: transform 0.18s ease, border-color 0.18s ease;
}
.footer-red-btn:hover {
  transform: translateY(-2px);
  border-color: #1B5E20;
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
















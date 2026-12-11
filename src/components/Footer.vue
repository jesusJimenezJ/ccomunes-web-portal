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
  'https://www.linkedin.com/company/ccomunes/';
</script>

<template>
  <footer style="background:#FAF8F5;border-top:1px solid #E4E4E7;color:#18181B;">
    <div class="cc-container" style="padding:52px 24px 36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:32px;">
      <!-- Marca y Estatuto -->
      <div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <img
            src="/logo-10.jpeg"
            alt="Logo 10 años CCOMUNES"
            style="width:46px;height:46px;object-fit:contain;border-radius:50%;background:#FFFFFF;border:1px solid #E4E4E7;padding:2px;"
          />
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
        <h4 style="font-family:var(--font-display);font-size:0.95rem;margin:0 0 12px;">Redes Oficiales (Linktree)</h4>
        <ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px;font-size:0.86rem;">
          <li>
            <a :href="INSTITUCION.linktree || 'https://linktr.ee/ccomunes'" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>Linktree Oficial:</strong> linktr.ee/ccomunes
            </a>
          </li>
          <li>
            <a :href="INSTITUCION.redes?.facebook || 'https://www.facebook.com/Ccomunes'" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>Facebook:</strong> /Ccomunes
            </a>
          </li>
          <li>
            <a :href="INSTITUCION.redes?.instagram || 'https://www.instagram.com/ccomunes.oficial'" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>Instagram:</strong> @ccomunes.oficial
            </a>
          </li>
          <li>
            <a :href="INSTITUCION.redes?.tiktok || 'https://www.tiktok.com/@colectivo.ccomunes'" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>TikTok:</strong> @colectivo.ccomunes
            </a>
          </li>
          <li>
            <a :href="INSTITUCION.redes?.youtube || 'https://www.youtube.com/@colectivoccomunes8536'" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>YouTube:</strong> CCOMUNES Psicología
            </a>
          </li>
          <li>
            <a :href="linkedinLink" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>LinkedIn:</strong> /company/ccomunes
            </a>
          </li>
          <li>
            <a :href="whatsappLink" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>WhatsApp Institucional:</strong> {{ whatsappNumero }}
            </a>
          </li>
          <li>
            <a :href="canalWhatsappLink" target="_blank" rel="noopener" style="color:#52525B;text-decoration:none;">
              <strong>Canal de WhatsApp:</strong> CCOMUNES Oficial
            </a>
          </li>
        </ul>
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
</style>






<script setup>
import { ref } from 'vue';
import { INSTITUCION } from '../data/ccomunesData';

const enviado = ref(false);
const solicitud = ref({
  organizacion: '',
  contacto: '',
  correo: '',
  linea: 'Asesoría y Consultoría Organizativa',
  mensaje: '',
});

function enviarSolicitud() {
  const texto = [
    '*SOLICITUD INSTITUCIONAL — CCOMUNES*',
    `*Organización:* ${solicitud.value.organizacion}`,
    `*Contacto:* ${solicitud.value.contacto}`,
    `*Correo:* ${solicitud.value.correo}`,
    `*Línea:* ${solicitud.value.linea}`,
    `*Detalle:* ${solicitud.value.mensaje}`
  ].join('\n');
  window.open(`https://wa.me/51976968901?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  enviado.value = true;
}
</script>

<template>
  <section style="padding:52px 0 36px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <span class="cc-badge-green" style="margin-bottom:10px;">Articulación Institucional (Art. 3 inc. b y d)</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Asesoría, Proyectos Sociales e Incidencia Política</h1>
      <p style="color:#475569;max-width:780px;margin:0;">
        Acompañamos procesos organizativos, formulamos proyectos participativos y celebramos convenios interinstitucionales con entidades públicas, privadas y de la sociedad civil.
      </p>
    </div>
  </section>

  <section class="cc-section">
    <div class="cc-container" style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:36px;align-items:start;">
      <div style="display:grid;gap:20px;">
        <div class="cc-card">
          <h2 style="font-size:1.18rem;margin:0 0 8px;">Asesoría y Consultoría Participativa</h2>
          <p style="color:#475569;font-size:0.93rem;margin:0;">Diagnósticos comunitarios, fortalecimiento de equipos territoriales, evaluación participativa de programas sociales y cuidado de equipos.</p>
        </div>
        <div class="cc-card">
          <h2 style="font-size:1.18rem;margin:0 0 8px;">Diseño y Ejecución de Proyectos Sociales</h2>
          <p style="color:#475569;font-size:0.93rem;margin:0;">Co-diseño de intervenciones en salud mental comunitaria, prevención de violencias, liderazgo juvenil y desarrollo territorial.</p>
        </div>
        <div id="incidencia" class="cc-card">
          <h2 style="font-size:1.18rem;margin:0 0 8px;">Incidencia Política y Convenios (Art. 27 inc. e)</h2>
          <p style="color:#475569;font-size:0.93rem;margin:0;">Elaboración de informes técnicos, propuestas normativas y alianzas académicas con universidades, centros federados y gobiernos locales.</p>
        </div>
      </div>

      <div class="cc-card" style="background:#F8FAFC;">
        <h2 style="font-size:1.18rem;margin:0 0 8px;">Iniciar diálogo o solicitar propuesta</h2>
        <p style="font-size:0.88rem;color:#475569;margin:0 0 18px;">
          También puedes escribirnos directamente a <strong>{{ INSTITUCION.correo }}</strong> o al WhatsApp <strong>{{ INSTITUCION.whatsapp }}</strong>.
        </p>

        <div v-if="enviado" style="padding:18px;background:#F0FDF4;border:1px solid #BBF7D0;border-radius:10px;color:#1B5E20;">
          <strong>Solicitud registrada correctamente.</strong> El Consejo Directivo de CCOMUNES se pondrá en contacto con tu organización a la brevedad.
        </div>

        <form v-else @submit.prevent="enviarSolicitud" style="display:grid;gap:12px;">
          <input v-model="solicitud.organizacion" required placeholder="Nombre de la organización, colectivo o institución" class="cc-input" />
          <input v-model="solicitud.contacto" required placeholder="Persona de contacto y cargo" class="cc-input" />
          <input v-model="solicitud.correo" type="email" required placeholder="Correo electrónico institucional" class="cc-input" />
          <select v-model="solicitud.linea" class="cc-select">
            <option>Asesoría y Consultoría Organizativa</option>
            <option>Formulación / Ejecución de Proyecto Social</option>
            <option>Convenio Académico / Formativo</option>
            <option>Incidencia Política / Informe Técnico</option>
          </select>
          <textarea v-model="solicitud.mensaje" rows="4" required placeholder="Cuéntanos brevemente el objetivo, territorio y fechas estimadas..." class="cc-textarea"></textarea>
          <button type="submit" class="cc-btn cc-btn-primary">Enviar Solicitud a CCOMUNES</button>
        </form>
      </div>
    </div>
  </section>
</template>



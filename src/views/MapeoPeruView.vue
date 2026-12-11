<script setup>
import { ref, computed, onMounted } from 'vue';
import { ccomunesApi } from '../services/ccomunesApi';
import EntrevistaBanner from '../components/EntrevistaBanner.vue';

const registros = ref([]);
const filtroCategoria = ref('');
const filtroEnfoque = ref('');
const filtroRegion = ref('');
const mostrarForm = ref(false);
const entidadActiva = ref(null);

const nuevo = ref({
  entidad: '',
  institucion: '',
  categoria: 'Grupo de Investigación',
  enfoque: 'Psicología Social Comunitaria',
  region: 'Lima',
  ubicacionMapa: '',
  enlace: '',
});

onMounted(async () => {
  registros.value = await ccomunesApi.getMapeoPeru();
  if (registros.value.length > 0) {
    entidadActiva.value = registros.value[0];
  }
});

const filtrados = computed(() => {
  return registros.value.filter((r) => {
    return (!filtroCategoria.value || r.categoria === filtroCategoria.value) &&
           (!filtroEnfoque.value || r.enfoque === filtroEnfoque.value) &&
           (!filtroRegion.value || r.region === filtroRegion.value);
  });
});

const googleMapsMapeoUrl = computed(() => {
  const query = entidadActiva.value
    ? (entidadActiva.value.ubicacionMapa || `${entidadActiva.value.institucion}, ${entidadActiva.value.region}, Perú`)
    : 'Lima, Perú';
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
});

async function agregarRegistro() {
  if (!nuevo.value.entidad.trim()) return;
  const creado = await ccomunesApi.addRegistroMapeo({
    ...nuevo.value,
    ubicacionMapa: nuevo.value.ubicacionMapa || `${nuevo.value.institucion}, ${nuevo.value.region}, Perú`,
  });
  registros.value = await ccomunesApi.getMapeoPeru();
  entidadActiva.value = creado;
  const msgMap = [
    '*SUGERENCIA DE ESPACIO — MAPEO EN PSC PERÚ*',
    `*Entidad / Grupo:* ${creado.entidad}`,
    `*Institución:* ${creado.institucion}`,
    `*Categoría:* ${creado.categoria}`,
    `*Región:* ${creado.region}`,
    `*Enlace:* ${creado.enlace || 'No especificado'}`
  ].join('\n');
  window.open(`https://wa.me/51976968901?text=${encodeURIComponent(msgMap)}`, '_blank', 'noopener');
  mostrarForm.value = false;
  nuevo.value.entidad = '';
  nuevo.value.institucion = '';
  nuevo.value.ubicacionMapa = '';
  nuevo.value.enlace = '';
}
</script>

<template>
  <section style="padding:52px 0 36px;background:#FAF8F5;border-bottom:1px solid #E4E4E7;">
    <div class="cc-container" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:20px;">
      <div style="max-width:780px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <span class="cc-badge-anniversary">Iniciativa Nacional · Art. 3 inc. c)</span>
          <span class="cc-badge-green">Red de Formación, Investigación y Praxis</span>
        </div>
        <h1 style="font-size:clamp(1.9rem,3.6vw,2.5rem);font-weight:800;margin:0 0 12px;">
          Mapeo en PSC — Psicología Social y Comunitaria en el Perú
        </h1>
        <p style="color:#475569;font-size:1.02rem;margin:0;">
          Presentación y directorio georreferenciado de grupos de investigación, cátedras universitarias, programas de formación, colectivos estudiantiles y centros de capacitación en Psicología Social y Comunitaria en todo el país.
        </p>
      </div>

      <button @click="mostrarForm = !mostrarForm" class="cc-btn cc-btn-primary">
        {{ mostrarForm ? 'Cerrar formulario' : '+ Sugerir Espacio / Grupo en PSC' }}
      </button>
    </div>
  </section>

  <section class="cc-section" style="padding-top:36px;">
    <div class="cc-container">
      <!-- FORMULARIO -->
      <form v-if="mostrarForm" @submit.prevent="agregarRegistro" class="cc-card" style="margin-bottom:28px;background:#FAF8F5;">
        <h2 style="font-size:1.18rem;margin:0 0 14px;">Añadir registro al Mapeo en PSC</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:12px;">
          <input v-model="nuevo.entidad" required placeholder="Nombre del grupo, cátedra o programa" class="cc-input" />
          <input v-model="nuevo.institucion" required placeholder="Universidad o Institución" class="cc-input" />
          <select v-model="nuevo.categoria" class="cc-select">
            <option>Grupo de Investigación</option>
            <option>Cátedra / Asignatura Universitaria</option>
            <option>Programa de Formación / Diplomado</option>
            <option>Centro de Capacitación</option>
            <option>Línea de Investigación</option>
          </select>
          <select v-model="nuevo.enfoque" class="cc-select">
            <option>Psicología Social Comunitaria</option>
            <option>Psicología Social</option>
            <option>Salud Mental Comunitaria</option>
          </select>
          <input v-model="nuevo.region" required placeholder="Región (ej. Lima, Cusco, Arequipa)" class="cc-input" />
          <input v-model="nuevo.ubicacionMapa" placeholder="Dirección o campus en Google Maps (opcional)" class="cc-input" />
          <input v-model="nuevo.enlace" placeholder="URL oficial (opcional)" class="cc-input" />
        </div>
        <button type="submit" class="cc-btn cc-btn-primary" style="align-self:flex-start;">Registrar en Mapeo en PSC</button>
      </form>

      <!-- VISOR GOOGLE MAPS INSTITUCIONAL -->
      <div class="cc-card" style="padding:0;overflow:hidden;margin-bottom:32px;border:1px solid #CBD5E1;">
        <div style="padding:16px 22px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <span style="font-size:0.75rem;font-weight:800;color:#B45309;text-transform:uppercase;">Geolocalización Académica · Google Maps</span>
            <div style="font-weight:700;font-size:1.05rem;color:#0F172A;">
              {{ entidadActiva ? `${entidadActiva.entidad} — ${entidadActiva.institucion} (${entidadActiva.region})` : 'Selecciona un espacio del directorio' }}
            </div>
          </div>
          <span style="font-size:0.8rem;color:#64748B;">Haz clic en «Ver mapa» en la tabla inferior</span>
        </div>
        <iframe
          :src="googleMapsMapeoUrl"
          width="100%"
          height="330"
          style="border:0;display:block;"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <!-- FILTROS -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:24px;">
        <select v-model="filtroCategoria" class="cc-select">
          <option value="">Todas las categorías</option>
          <option>Grupo de Investigación</option>
          <option>Cátedra / Asignatura Universitaria</option>
          <option>Programa de Formación / Diplomado</option>
          <option>Centro de Capacitación</option>
          <option>Línea de Investigación</option>
        </select>
        <select v-model="filtroEnfoque" class="cc-select">
          <option value="">Todos los enfoques</option>
          <option>Psicología Social Comunitaria</option>
          <option>Psicología Social</option>
          <option>Salud Mental Comunitaria</option>
        </select>
        <select v-model="filtroRegion" class="cc-select">
          <option value="">Todas las regiones</option>
          <option value="Lima">Lima</option>
          <option value="Cusco">Cusco</option>
          <option value="Arequipa">Arequipa</option>
        </select>
      </div>

      <!-- TABLA INTERACTIVA -->
      <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;text-align:left;font-size:0.91rem;">
          <thead>
            <tr style="background:#F8FAFC;border-bottom:1px solid #E2E8F0;">
              <th style="padding:14px 16px;">Espacio / Programa</th>
              <th style="padding:14px 16px;">Universidad / Institución</th>
              <th style="padding:14px 16px;">Categoría</th>
              <th style="padding:14px 16px;">Región</th>
              <th style="padding:14px 16px;">Ubicación</th>
              <th style="padding:14px 16px;">Enlace</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="r in filtrados"
              :key="r.id"
              :style="{ background: entidadActiva?.id === r.id ? '#F0FDF4' : 'transparent' }"
              style="border-bottom:1px solid #F1F5F9;"
            >
              <td style="padding:14px 16px;font-weight:700;">{{ r.entidad }}</td>
              <td style="padding:14px 16px;color:#475569;">{{ r.institucion }}</td>
              <td style="padding:14px 16px;"><span class="cc-badge-green">{{ r.categoria }}</span></td>
              <td style="padding:14px 16px;font-weight:600;">{{ r.region }}</td>
              <td style="padding:14px 16px;">
                <button @click="entidadActiva = r" class="cc-btn cc-btn-outline" style="padding:6px 12px;font-size:0.8rem;">
                  {{ entidadActiva?.id === r.id ? 'En mapa ✓' : 'Ver mapa' }}
                </button>
              </td>
              <td style="padding:14px 16px;">
                <a v-if="r.enlace" :href="r.enlace" target="_blank" rel="noopener" style="color:#1B5E20;font-weight:600;text-decoration:none;">Visitar &rarr;</a>
                <span v-else>—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- BLOQUE DE ENTREVISTA CON ANIMACIÓN DE GRABACIÓN -->
      <EntrevistaBanner contexto="Mapeo en PSC" />
    </div>
  </section>
</template>




<script setup>
import { ref, computed, onMounted } from 'vue';
import { ccomunesApi } from '../services/ccomunesApi';
import { EJES_TEMATICOS } from '../data/ccomunesData';
import EntrevistaBanner from '../components/EntrevistaBanner.vue';

const iniciativas = ref([]);
const filtroTexto = ref('');
const filtroRegion = ref('');
const filtroEje = ref('');
const mostrarFormulario = ref(false);
const seleccionada = ref(null);

const nueva = ref({
  nombre: '',
  tipo: 'Organización Comunitaria',
  region: 'Lima',
  distrito: '',
  ubicacionMapa: '',
  eje: 'Salud mental comunitaria',
  anioInicio: 2024,
  descripcion: '',
});

onMounted(async () => {
  iniciativas.value = await ccomunesApi.getObservatorio();
  if (iniciativas.value.length > 0) {
    seleccionada.value = iniciativas.value[0];
  }
});

const filtradas = computed(() => {
  return iniciativas.value.filter((item) => {
    const matchTexto = !filtroTexto.value ||
      item.nombre.toLowerCase().includes(filtroTexto.value.toLowerCase()) ||
      item.distrito.toLowerCase().includes(filtroTexto.value.toLowerCase());
    const matchRegion = !filtroRegion.value || item.region === filtroRegion.value;
    const matchEje = !filtroEje.value || item.eje === filtroEje.value;
    return matchTexto && matchRegion && matchEje;
  });
});

const googleMapsUrl = computed(() => {
  const query = seleccionada.value
    ? (seleccionada.value.ubicacionMapa || `${seleccionada.value.distrito}, ${seleccionada.value.region}, Perú`)
    : 'Perú';
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
});

async function registrarIniciativa() {
  if (!nueva.value.nombre.trim()) return;
  const creada = await ccomunesApi.addIniciativaObservatorio({
    ...nueva.value,
    ubicacionMapa: nueva.value.ubicacionMapa || `${nueva.value.distrito}, ${nueva.value.region}, Perú`,
  });
  iniciativas.value = await ccomunesApi.getObservatorio();
  seleccionada.value = creada;
  const msgObs = [
    '*NUEVA INICIATIVA — OBSERVATORIO CCOMUNES*',
    `*Nombre:* ${creada.nombre}`,
    `*Tipo:* ${creada.tipo}`,
    `*Ubicación:* ${creada.distrito}, ${creada.region}`,
    `*Eje:* ${creada.eje}`,
    `*Descripción:* ${creada.descripcion}`
  ].join('\n');
  window.open(`https://wa.me/51976968901?text=${encodeURIComponent(msgObs)}`, '_blank', 'noopener');
  mostrarFormulario.value = false;
  nueva.value.nombre = '';
  nueva.value.distrito = '';
  nueva.value.ubicacionMapa = '';
  nueva.value.descripcion = '';
}
</script>

<template>
  <section style="padding:52px 0 36px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;">
      <div>
        <span class="cc-badge-green" style="margin-bottom:10px;">Tejido Social y Territorial</span>
        <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Observatorio de Comunidades e Iniciativas Comunitarias</h1>
        <p style="color:#475569;max-width:740px;margin:0;">
          Visibilización y geolocalización de organizaciones sociales, redes de apoyo mutuo y experiencias de autogestión comunitaria en el Perú.
        </p>
      </div>
      <button @click="mostrarFormulario = !mostrarFormulario" class="cc-btn cc-btn-primary">
        {{ mostrarFormulario ? 'Cerrar formulario' : '+ Registrar Iniciativa Comunitaria' }}
      </button>
    </div>
  </section>

  <section class="cc-section" style="padding-top:36px;">
    <div class="cc-container">
      <form v-if="mostrarFormulario" @submit.prevent="registrarIniciativa" class="cc-card" style="margin-bottom:28px;background:#F8FAFC;">
        <h3 style="margin:0 0 14px;">Postular nueva iniciativa al Observatorio</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:12px;">
          <input v-model="nueva.nombre" required placeholder="Nombre de la organización o colectivo" class="cc-input" />
          <select v-model="nueva.tipo" class="cc-select">
            <option>Organización Comunitaria</option>
            <option>Red de Apoyo Mutuo</option>
            <option>Colectivo Juvenil</option>
            <option>Olla Común / Salud Comunitaria</option>
          </select>
          <input v-model="nueva.region" required placeholder="Región (ej. Lima, Cusco)" class="cc-input" />
          <input v-model="nueva.distrito" required placeholder="Provincia / Distrito" class="cc-input" />
          <input v-model="nueva.ubicacionMapa" placeholder="Referencia exacta para Google Maps (opcional)" class="cc-input" />
          <select v-model="nueva.eje" class="cc-select">
            <option v-for="e in EJES_TEMATICOS" :key="e.num" :value="e.titulo">{{ e.titulo }}</option>
          </select>
        </div>
        <textarea v-model="nueva.descripcion" rows="3" required placeholder="Describe el trabajo comunitario, territorio y redes de apoyo mutuo..." class="cc-textarea" style="margin-bottom:12px;"></textarea>
        <button type="submit" class="cc-btn cc-btn-primary" style="align-self:flex-start;">Guardar Iniciativa</button>
      </form>

      <div class="cc-card" style="padding:0;overflow:hidden;margin-bottom:32px;border:1px solid #CBD5E1;">
        <div style="padding:16px 22px;background:#F8FAFC;border-bottom:1px solid #E2E8F0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <span style="font-size:0.75rem;font-weight:800;color:#1B5E20;text-transform:uppercase;">Ubicación Territorial · Google Maps</span>
            <div style="font-weight:700;font-size:1.05rem;color:#0F172A;">
              {{ seleccionada ? `${seleccionada.nombre} (${seleccionada.distrito}, ${seleccionada.region})` : 'Selecciona una iniciativa para ubicarla' }}
            </div>
          </div>
          <span style="font-size:0.8rem;color:#64748B;">Haz clic en «Ubicar en Google Maps» en cualquier tarjeta</span>
        </div>
        <iframe
          :src="googleMapsUrl"
          width="100%"
          height="330"
          style="border:0;display:block;"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:28px;">
        <input v-model="filtroTexto" placeholder="Buscar por nombre o distrito..." class="cc-input" />
        <select v-model="filtroRegion" class="cc-select">
          <option value="">Todas las regiones</option>
          <option value="Lima">Lima</option>
          <option value="Cusco">Cusco</option>
          <option value="Ayacucho">Ayacucho</option>
        </select>
        <select v-model="filtroEje" class="cc-select">
          <option value="">Todos los ejes temáticos</option>
          <option v-for="e in EJES_TEMATICOS" :key="e.num" :value="e.titulo">{{ e.titulo }}</option>
        </select>
      </div>

      <div class="cc-grid-3">
        <article
          v-for="item in filtradas"
          :key="item.id"
          class="cc-card"
          :style="{ borderColor: seleccionada?.id === item.id ? '#1B5E20' : '#E2E8F0' }"
        >
          <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
            <span class="cc-badge-green">{{ item.region }} · {{ item.distrito }}</span>
            <span style="font-size:0.78rem;color:#64748B;">Desde {{ item.anioInicio }}</span>
          </div>
          <h2 style="font-size:1.12rem;font-weight:700;margin:0 0 6px;">{{ item.nombre }}</h2>
          <div style="font-size:0.82rem;font-weight:600;color:#B45309;margin-bottom:10px;">{{ item.eje }}</div>
          <p style="font-size:0.9rem;color:#475569;margin:0 0 16px;flex:1;">{{ item.descripcion }}</p>
          <button
            @click="seleccionada = item"
            class="cc-btn"
            :class="seleccionada?.id === item.id ? 'cc-btn-primary' : 'cc-btn-outline'"
            style="width:100%;"
          >
            {{ seleccionada?.id === item.id ? 'Ubicado en el mapa ✓' : 'Ubicar en Google Maps' }}
          </button>
        </article>
      </div>

      <!-- BLOQUE DE ENTREVISTA CON ANIMACIÓN DE GRABACIÓN -->
      <EntrevistaBanner contexto="Observatorio de Comunidades" />
    </div>
  </section>
</template>


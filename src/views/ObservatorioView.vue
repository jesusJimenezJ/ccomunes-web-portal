<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import { OBSERVATORIO_SEED } from '../data/ccomunesData';

const CORREO_CCOMUNES = 'psicologiaccomunitaria@gmail.com';

const registros = ref([...OBSERVATORIO_SEED]);
const tipoActivo = ref('Todos');
const deptoActivo = ref('Todos');
const busqueda = ref('');
const seleccionada = ref(OBSERVATORIO_SEED[0]);

// Estado del modal de sugerencia (igual que en Mapeo en PSC)
const modalAbierto = ref(false);
const enviando = ref(false);
const mensajeEstado = ref('');
const formSugerencia = ref({
  nombre: '',
  tipo: 'Organización Comunitaria / Red Territorial',
  departamento: 'Lima',
  ubicacion: '',
  periodo: 'Activo',
  lat: '',
  lng: '',
  articulacion: '',
  descripcion: '',
  contacto: ''
});

const tipos = computed(() => [
  'Todos',
  ...new Set(registros.value.map((item) => item.tipo))
]);

const departamentos = computed(() => [
  'Todos',
  ...new Set(registros.value.map((item) => item.departamento))
]);

const totalCSMC = computed(() =>
  registros.value.filter((i) => i.tipo === 'Centro de Salud Mental Comunitaria (CSMC)').length
);

const totalOrganizaciones = computed(() =>
  registros.value.filter((i) => i.tipo === 'Organización Comunitaria / Red Territorial').length
);

const totalIniciativas = computed(() =>
  registros.value.filter(
    (i) => i.tipo === 'Iniciativa Formativa / Encuentro' || i.tipo === 'Proyecto Comunitario Territorial'
  ).length
);

const filtradas = computed(() => {
  return registros.value.filter((item) => {
    const coincideTipo = tipoActivo.value === 'Todos' || item.tipo === tipoActivo.value;
    const coincideDepto = deptoActivo.value === 'Todos' || item.departamento === deptoActivo.value;
    const q = busqueda.value.trim().toLowerCase();
    const coincideTexto =
      !q ||
      item.nombre.toLowerCase().includes(q) ||
      item.ubicacion.toLowerCase().includes(q) ||
      item.descripcion.toLowerCase().includes(q) ||
      item.articulacion.toLowerCase().includes(q);
    return coincideTipo && coincideDepto && coincideTexto;
  });
});

let mapInstance = null;
let markersLayer = null;

function initOrUpdateMap() {
  if (typeof window === 'undefined' || !window.L) return;
  const L = window.L;

  if (!mapInstance) {
    const container = document.getElementById('ccomunes-observatorio-map');
    if (!container) return;
    mapInstance = L.map(container).setView([-9.8, -75.0], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors | Observatorio Comunitario del Perú'
    }).addTo(mapInstance);
    markersLayer = L.layerGroup().addTo(mapInstance);
  }

  markersLayer.clearLayers();
  const bounds = [];

  filtradas.value.forEach((item) => {
    if (typeof item.lat === 'number' && typeof item.lng === 'number' && !isNaN(item.lat) && !isNaN(item.lng)) {
      const marker = L.marker([item.lat, item.lng]);
      marker.bindPopup(`
        <div style="min-width:215px;font-family:inherit;">
          <strong style="color:#1B5E20;font-size:13px;">${item.nombre}</strong><br/>
          <span style="font-size:11px;color:#D97706;font-weight:700;">${item.tipo}</span><br/>
          <span style="font-size:11px;color:#475569;">${item.ubicacion}</span>
          <p style="font-size:12px;margin:6px 0 0;color:#334155;">${item.descripcion}</p>
        </div>
      `);
      marker.on('click', () => {
        seleccionada.value = item;
      });
      marker.addTo(markersLayer);
      bounds.push([item.lat, item.lng]);
    }
  });

  if (bounds.length > 0) {
    mapInstance.fitBounds(bounds, { padding: [36, 36], maxZoom: 13 });
  } else {
    mapInstance.setView([-9.8, -75.0], 5);
  }
}

function enfocarRegistro(item) {
  seleccionada.value = item;
  if (mapInstance && typeof item.lat === 'number' && typeof item.lng === 'number') {
    mapInstance.setView([item.lat, item.lng], 14, { animate: true });
  }
}

async function enviarSugerencia() {
  if (!formSugerencia.value.nombre.trim() || !formSugerencia.value.ubicacion.trim()) return;
  enviando.value = true;
  mensajeEstado.value = '';

  const latNum = parseFloat(formSugerencia.value.lat);
  const lngNum = parseFloat(formSugerencia.value.lng);

  const nuevoRegistro = {
    id: 'obs-sug-' + Date.now(),
    nombre: formSugerencia.value.nombre.trim(),
    ubicacion: formSugerencia.value.ubicacion.trim(),
    departamento: formSugerencia.value.departamento.trim() || 'Lima',
    tipo: formSugerencia.value.tipo,
    periodo: formSugerencia.value.periodo.trim() || 'Activo',
    lat: !isNaN(latNum) ? latNum : -12.0464,
    lng: !isNaN(lngNum) ? lngNum : -77.0428,
    articulacion: formSugerencia.value.articulacion.trim() || 'Propuesta comunitaria enviada vía portal',
    descripcion: formSugerencia.value.descripcion.trim() || 'Registro sugerido para validación e incorporación en el Observatorio.'
  };

  try {
    await fetch(`https://formsubmit.co/ajax/${CORREO_CCOMUNES}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: `[Observatorio CCOMUNES] Nueva sugerencia: ${nuevoRegistro.nombre}`,
        _template: 'table',
        Seccion: 'Observatorio de Experiencias, CSMC y Organizaciones Comunitarias',
        Nombre: nuevoRegistro.nombre,
        Tipo: nuevoRegistro.tipo,
        Departamento: nuevoRegistro.departamento,
        Ubicacion: nuevoRegistro.ubicacion,
        Periodo: nuevoRegistro.periodo,
        Coordenadas: `${nuevoRegistro.lat}, ${nuevoRegistro.lng}`,
        Articulacion: nuevoRegistro.articulacion,
        Descripcion: nuevoRegistro.descripcion,
        Contacto_Remitente: formSugerencia.value.contacto || 'No especificado'
      })
    });
  } catch (e) {
    const asunto = encodeURIComponent(`[Observatorio CCOMUNES] Sugerencia: ${nuevoRegistro.nombre}`);
    const cuerpo = encodeURIComponent(
      `Nombre: ${nuevoRegistro.nombre}\nTipo: ${nuevoRegistro.tipo}\nDepartamento: ${nuevoRegistro.departamento}\nUbicación: ${nuevoRegistro.ubicacion}\nArticulación: ${nuevoRegistro.articulacion}\nDescripción: ${nuevoRegistro.descripcion}\nContacto: ${formSugerencia.value.contacto}`
    );
    window.open(`mailto:${CORREO_CCOMUNES}?subject=${asunto}&body=${cuerpo}`, '_blank');
  }

  registros.value.unshift(nuevoRegistro);
  seleccionada.value = nuevoRegistro;
  enviando.value = false;
  mensajeEstado.value = `¡Sugerencia enviada a ${CORREO_CCOMUNES} y previsualizada en el mapa!`;

  setTimeout(() => {
    modalAbierto.value = false;
    mensajeEstado.value = '';
    formSugerencia.value = {
      nombre: '',
      tipo: 'Organización Comunitaria / Red Territorial',
      departamento: 'Lima',
      ubicacion: '',
      periodo: 'Activo',
      lat: '',
      lng: '',
      articulacion: '',
      descripcion: '',
      contacto: ''
    };
  }, 1600);
}

onMounted(async () => {
  if (!window.L) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = () => nextTick(initOrUpdateMap);
    document.head.appendChild(script);
  } else {
    await nextTick();
    initOrUpdateMap();
  }
});

watch(filtradas, (nuevas) => {
  if (nuevas.length > 0 && !nuevas.some((i) => i.id === seleccionada.value?.id)) {
    seleccionada.value = nuevas[0];
  }
  nextTick(initOrUpdateMap);
});
</script>

<template>
  <section style="padding:52px 0 34px;background:#FAF8F5;border-bottom:1px solid #E2E8F0;">
    <div class="cc-container">
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <span class="cc-badge-amber">Mapeo Territorial · Art. 3 inc. c)</span>
        <span class="cc-badge-green">Salud Mental y Acción Comunitaria en el Perú</span>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:24px;">
        <div style="max-width:760px;">
          <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">
            Observatorio de Experiencias, CSMC y Organizaciones Comunitarias
          </h1>
          <p style="color:#475569;margin:0;line-height:1.55;">
            Registro georreferenciado individualizado de centros de salud mental comunitaria (CSMC), organizaciones comunitarias relevantes del país e iniciativas formativas y territoriales en el Perú.
          </p>
        </div>

        <button
          @click="modalAbierto = true"
          style="background:#1B5E20;color:#FFFFFF;border:none;padding:13px 22px;border-radius:10px;font-weight:700;font-size:0.92rem;cursor:pointer;box-shadow:0 4px 12px rgba(27,94,32,0.2);white-space:nowrap;"
        >
          + Sugerir Experiencia / CSMC / Organización
        </button>
      </div>

      <div class="cc-stats-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;">
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#1B5E20;">{{ registros.length }}</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Registros individuales mapeados</div>
        </div>
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#D97706;">{{ totalCSMC }}</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Centros de Salud Mental Comunitaria (CSMC)</div>
        </div>
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#1B5E20;">{{ totalOrganizaciones }}</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Organizaciones y redes comunitarias</div>
        </div>
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#D97706;">{{ totalIniciativas }}</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Jornadas, escuelas y proyectos</div>
        </div>
      </div>
    </div>
  </section>

  <section class="cc-section">
    <div class="cc-container">
      <!-- FILTROS POR TIPO DE ACTOR / INICIATIVA -->
      <div style="margin-bottom:12px;">
        <div style="font-size:0.78rem;font-weight:700;color:#475569;text-transform:uppercase;margin-bottom:6px;">
          Filtrar por tipo de actor o iniciativa:
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button
            v-for="tipo in tipos"
            :key="tipo"
            @click="tipoActivo = tipo"
            :style="{
              padding: '6px 13px',
              borderRadius: '999px',
              border: tipoActivo === tipo ? '1px solid #1B5E20' : '1px solid #CBD5E1',
              background: tipoActivo === tipo ? '#1B5E20' : '#FFFFFF',
              color: tipoActivo === tipo ? '#FFFFFF' : '#334155',
              fontSize: '0.8rem',
              fontWeight: '600',
              cursor: 'pointer'
            }"
          >
            {{ tipo }}
          </button>
        </div>
      </div>

      <!-- FILTRO POR DEPARTAMENTO Y BUSCADOR -->
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:22px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <span style="font-size:0.78rem;font-weight:700;color:#475569;">Departamento:</span>
          <button
            v-for="dep in departamentos"
            :key="dep"
            @click="deptoActivo = dep"
            :style="{
              padding: '5px 12px',
              borderRadius: '999px',
              border: deptoActivo === dep ? '1px solid #D97706' : '1px solid #CBD5E1',
              background: deptoActivo === dep ? '#D97706' : '#FFFFFF',
              color: deptoActivo === dep ? '#FFFFFF' : '#334155',
              fontSize: '0.79rem',
              fontWeight: '600',
              cursor: 'pointer'
            }"
          >
            {{ dep }}
          </button>
        </div>

        <input
          v-model="busqueda"
          type="text"
          placeholder="Buscar CSMC, olla común, organización o distrito..."
          style="padding:8px 14px;border:1px solid #CBD5E1;border-radius:10px;min-width:270px;font-size:0.86rem;"
        />
      </div>

      <!-- MAPA + FICHA DETALLADA -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%, 300px), 1fr));gap:22px;margin-bottom:32px;align-items:stretch;">
        <div class="cc-card" style="padding:12px;min-height:420px;display:flex;flex-direction:column;">
          <div id="ccomunes-observatorio-map" style="width:100%;height:400px;border-radius:10px;z-index:1;"></div>
        </div>

        <div v-if="seleccionada" class="cc-card" style="padding:24px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              <span class="cc-badge-green">{{ seleccionada.tipo }}</span>
              <span class="cc-badge-amber">{{ seleccionada.departamento }}</span>
            </div>
            <h2 style="font-size:1.28rem;font-weight:800;margin:0 0 8px;color:#0F172A;">{{ seleccionada.nombre }}</h2>
            <div style="font-size:0.86rem;font-weight:700;color:#1B5E20;margin-bottom:12px;">
              📍 {{ seleccionada.ubicacion }} · {{ seleccionada.periodo }}
            </div>
            <p style="font-size:0.92rem;color:#334155;line-height:1.6;margin:0 0 16px;">
              {{ seleccionada.descripcion }}
            </p>
          </div>
          <div style="border-top:1px solid #E2E8F0;padding-top:12px;font-size:0.82rem;color:#475569;">
            <div><strong>Articulación / Red:</strong> {{ seleccionada.articulacion }}</div>
            <div style="margin-top:4px;color:#64748B;">Coordenadas: {{ seleccionada.lat }}, {{ seleccionada.lng }}</div>
          </div>
        </div>
      </div>

      <!-- LISTADO INDIVIDUAL DE TARJETAS -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%, 275px), 1fr));gap:18px;">
        <div
          v-for="item in filtradas"
          :key="item.id"
          class="cc-card"
          @click="enfocarRegistro(item)"
          :style="{
            padding: '20px',
            cursor: 'pointer',
            border: seleccionada?.id === item.id ? '2px solid #1B5E20' : '1px solid #E2E8F0'
          }"
        >
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span style="font-size:0.73rem;font-weight:700;color:#D97706;text-transform:uppercase;">{{ item.tipo }}</span>
            <span style="font-size:0.75rem;color:#64748B;font-weight:600;">{{ item.periodo }}</span>
          </div>
          <h3 style="font-size:1rem;font-weight:800;margin:0 0 6px;color:#0F172A;">{{ item.nombre }}</h3>
          <div style="font-size:0.8rem;font-weight:600;color:#1B5E20;margin-bottom:8px;">📍 {{ item.ubicacion }}</div>
          <p style="font-size:0.84rem;color:#475569;line-height:1.5;margin:0;">{{ item.descripcion }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- MODAL PARA SUGERIR EXPERIENCIA / CSMC / ORGANIZACIÓN -->
  <div
    v-if="modalAbierto"
    @click.self="modalAbierto = false"
    style="position:fixed;inset:0;background:rgba(15,23,42,0.6);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999;"
  >
    <div style="background:#FFFFFF;border-radius:16px;max-width:580px;width:100%;max-height:90vh;overflow-y:auto;padding:26px;box-shadow:0 20px 40px rgba(0,0,0,0.2);">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
        <div>
          <span class="cc-badge-green" style="margin-bottom:6px;">Registro Participativo · Perú</span>
          <h3 style="font-size:1.25rem;font-weight:800;margin:0;color:#0F172A;">
            Sugerir Experiencia, CSMC u Organización Comunitaria
          </h3>
          <p style="font-size:0.82rem;color:#475569;margin:4px 0 0;">
            La propuesta se enviará directamente a <strong>{{ CORREO_CCOMUNES }}</strong> para validación e incorporación en el mapa nacional.
          </p>
        </div>
        <button
          @click="modalAbierto = false"
          style="background:#F1F5F9;border:none;width:32px;height:32px;border-radius:8px;font-weight:700;cursor:pointer;"
        >
          ✕
        </button>
      </div>

      <form @submit.prevent="enviarSugerencia" style="display:flex;flex-direction:column;gap:12px;">
        <div>
          <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Nombre de la organización, CSMC o iniciativa *</label>
          <input
            v-model="formSugerencia.nombre"
            required
            type="text"
            placeholder="Ej. CSMC San Borja / Olla Común Las Flores / Encuentro Regional..."
            style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;"
          />
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Tipo de actor / iniciativa *</label>
            <select
              v-model="formSugerencia.tipo"
              style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.86rem;background:#FFFFFF;"
            >
              <option value="Centro de Salud Mental Comunitaria (CSMC)">Centro de Salud Mental Comunitaria (CSMC)</option>
              <option value="Organización Comunitaria / Red Territorial">Organización Comunitaria / Red Territorial</option>
              <option value="Iniciativa Formativa / Encuentro">Iniciativa Formativa / Encuentro</option>
              <option value="Proyecto Comunitario Territorial">Proyecto Comunitario Territorial</option>
            </select>
          </div>

          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Departamento *</label>
            <input
              v-model="formSugerencia.departamento"
              required
              type="text"
              placeholder="Ej. Lima, Cusco, Ucayali, Loreto..."
              style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;"
            />
          </div>
        </div>

        <div>
          <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Ubicación exacta (Distrito / Dirección / Referencia) *</label>
          <input
            v-model="formSugerencia.ubicacion"
            required
            type="text"
            placeholder="Ej. Jr. Los Sauces 240, San Juan de Lurigancho, Lima"
            style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;"
          />
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Latitud (opcional)</label>
            <input
              v-model="formSugerencia.lat"
              type="text"
              placeholder="Ej. -12.0464"
              style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;"
            />
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Longitud (opcional)</label>
            <input
              v-model="formSugerencia.lng"
              type="text"
              placeholder="Ej. -77.0428"
              style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;"
            />
          </div>
        </div>

        <div>
          <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Articulación / Red de trabajo</label>
          <input
            v-model="formSugerencia.articulacion"
            type="text"
            placeholder="Ej. DIRIS Lima Norte, organizaciones vecinales, universidad..."
            style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;"
          />
        </div>

        <div>
          <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Descripción breve de la labor comunitaria *</label>
          <textarea
            v-model="formSugerencia.descripcion"
            required
            rows="3"
            placeholder="Describe el enfoque comunitario, población con la que trabaja y acciones principales..."
            style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;font-family:inherit;"
          ></textarea>
        </div>

        <div>
          <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Correo o teléfono de quien sugiere (opcional)</label>
          <input
            v-model="formSugerencia.contacto"
            type="text"
            placeholder="Ej. nombre@correo.com / +51 999 999 999"
            style="width:100%;padding:9px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.88rem;"
          />
        </div>

        <div v-if="mensajeEstado" style="background:#E8F5E9;color:#1B5E20;padding:10px 12px;border-radius:8px;font-size:0.84rem;font-weight:600;">
          {{ mensajeEstado }}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:6px;">
          <button
            type="button"
            @click="modalAbierto = false"
            style="padding:10px 16px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;font-weight:600;cursor:pointer;"
          >
            Cancelar
          </button>
          <button
            type="submit"
            :disabled="enviando"
            style="padding:10px 18px;border-radius:8px;border:none;background:#1B5E20;color:#FFFFFF;font-weight:700;cursor:pointer;"
          >
            {{ enviando ? 'Enviando...' : 'Enviar sugerencia a CCOMUNES' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>


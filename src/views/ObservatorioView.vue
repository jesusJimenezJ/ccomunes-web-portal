<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import { OBSERVATORIO_SEED } from '../data/ccomunesData';

const registros = ref(OBSERVATORIO_SEED);
const tipoActivo = ref('Todos');
const deptoActivo = ref('Todos');
const busqueda = ref('');
const seleccionada = ref(OBSERVATORIO_SEED[0]);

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
    if (typeof item.lat === 'number' && typeof item.lng === 'number') {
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
      <span class="cc-badge-green" style="margin-bottom:10px;">Mapeo Territorial · Salud Mental y Acción Comunitaria en el Perú</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Observatorio de Experiencias, CSMC y Organizaciones Comunitarias</h1>
      <p style="color:#475569;max-width:860px;margin:0 0 22px;">
        Registro georreferenciado individualizado de centros de salud mental comunitaria (CSMC), organizaciones comunitarias relevantes del país e iniciativas formativas y territoriales en el Perú.
      </p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;">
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
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:22px;margin-bottom:32px;align-items:stretch;">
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
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px;">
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
</template>

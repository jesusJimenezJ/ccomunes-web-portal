<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import { OBSERVATORIO_SEED } from '../data/ccomunesData';

const experiencias = ref(OBSERVATORIO_SEED);
const macroActiva = ref('Todas');
const ejeActivo = ref('Todos');
const busqueda = ref('');
const seleccionada = ref(OBSERVATORIO_SEED[1]);

const macroregiones = [
  'Todas',
  'Costa Norte',
  'Costa Centro',
  'Sierra Centro',
  'Sierra Sur',
  'Selva Norte',
  'Selva Centro y Sur'
];

const ejes = computed(() => [
  'Todos',
  ...new Set(experiencias.value.map((item) => item.eje))
]);

const filtradas = computed(() => {
  return experiencias.value.filter((item) => {
    const coincideMacro = macroActiva.value === 'Todas' || item.macroregion === macroActiva.value;
    const coincideEje = ejeActivo.value === 'Todos' || item.eje === ejeActivo.value;
    const q = busqueda.value.trim().toLowerCase();
    const coincideTexto =
      !q ||
      item.nombre.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q) ||
      item.descripcion.toLowerCase().includes(q) ||
      item.aliados.toLowerCase().includes(q);
    return coincideMacro && coincideEje && coincideTexto;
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
    // Centrado estrictamente en el Perú
    mapInstance = L.map(container).setView([-9.4, -75.2], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors | Observatorio Nacional CCOMUNES (Perú)'
    }).addTo(mapInstance);
    markersLayer = L.layerGroup().addTo(mapInstance);
  }

  markersLayer.clearLayers();
  const bounds = [];

  filtradas.value.forEach((exp) => {
    if (typeof exp.lat === 'number' && typeof exp.lng === 'number') {
      const marker = L.marker([exp.lat, exp.lng]);
      marker.bindPopup(`
        <div style="min-width:215px;font-family:inherit;">
          <strong style="color:#1B5E20;font-size:13px;">${exp.nombre}</strong><br/>
          <span style="font-size:11px;color:#D97706;font-weight:700;">${exp.region} · ${exp.periodo}</span>
          <p style="font-size:12px;margin:6px 0 0;color:#334155;">${exp.descripcion}</p>
        </div>
      `);
      marker.on('click', () => {
        seleccionada.value = exp;
      });
      marker.addTo(markersLayer);
      bounds.push([exp.lat, exp.lng]);
    }
  });

  if (bounds.length > 0) {
    mapInstance.fitBounds(bounds, { padding: [36, 36], maxZoom: 12 });
  } else {
    mapInstance.setView([-9.4, -75.2], 5);
  }
}

function enfocarExperiencia(exp) {
  seleccionada.value = exp;
  if (mapInstance && typeof exp.lat === 'number' && typeof exp.lng === 'number') {
    mapInstance.setView([exp.lat, exp.lng], 12, { animate: true });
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
      <span class="cc-badge-green" style="margin-bottom:10px;">Observatorio Nacional de Praxis Comunitaria · Perú (2016–2026)</span>
      <h1 style="font-size:2.1rem;font-weight:800;margin:0 0 10px;">Observatorio de Experiencias y Territorios del Perú</h1>
      <p style="color:#475569;max-width:840px;margin:0 0 22px;">
        Registro georreferenciado en Costa, Sierra y Selva (Norte, Centro y Sur del Perú) de procesos formativos, encuentros académico-comunitarios, salud mental y articulaciones territoriales desarrolladas por CCOMUNES y su equipo.
      </p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;">
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#1B5E20;">{{ experiencias.length }}</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Experiencias georreferenciadas</div>
        </div>
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#D97706;">3 regiones</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Costa, Sierra y Selva del Perú</div>
        </div>
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#1B5E20;">6 departamentos</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Áncash, Lima, Huancavelica, Cusco, Loreto y Ucayali</div>
        </div>
        <div class="cc-card" style="padding:16px;">
          <div style="font-size:1.65rem;font-weight:800;color:#D97706;">10 años</div>
          <div style="font-size:0.82rem;color:#475569;font-weight:600;">Trayectoria institucional (2016–2026)</div>
        </div>
      </div>
    </div>
  </section>

  <section class="cc-section">
    <div class="cc-container">
      <!-- FILTROS POR MACROREGIÓN (COSTA, SIERRA, SELVA) -->
      <div style="margin-bottom:12px;">
        <div style="font-size:0.78rem;font-weight:700;color:#475569;text-transform:uppercase;margin-bottom:6px;">
          Filtrar por Macroregión del Perú:
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button
            v-for="macro in macroregiones"
            :key="macro"
            @click="macroActiva = macro"
            :style="{
              padding: '6px 13px',
              borderRadius: '999px',
              border: macroActiva === macro ? '1px solid #D97706' : '1px solid #CBD5E1',
              background: macroActiva === macro ? '#D97706' : '#FFFFFF',
              color: macroActiva === macro ? '#FFFFFF' : '#334155',
              fontSize: '0.8rem',
              fontWeight: '600',
              cursor: 'pointer'
            }"
          >
            {{ macro }}
          </button>
        </div>
      </div>

      <!-- FILTROS POR EJE Y BUSCADOR -->
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:22px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button
            v-for="eje in ejes"
            :key="eje"
            @click="ejeActivo = eje"
            :style="{
              padding: '6px 13px',
              borderRadius: '999px',
              border: ejeActivo === eje ? '1px solid #1B5E20' : '1px solid #CBD5E1',
              background: ejeActivo === eje ? '#1B5E20' : '#FFFFFF',
              color: ejeActivo === eje ? '#FFFFFF' : '#334155',
              fontSize: '0.8rem',
              fontWeight: '600',
              cursor: 'pointer'
            }"
          >
            {{ eje }}
          </button>
        </div>

        <input
          v-model="busqueda"
          type="text"
          placeholder="Buscar departamento, proyecto o alianza..."
          style="padding:8px 14px;border:1px solid #CBD5E1;border-radius:10px;min-width:260px;font-size:0.86rem;"
        />
      </div>

      <!-- MAPA DEL PERÚ + FICHA ACTIVA -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:22px;margin-bottom:32px;align-items:stretch;">
        <div class="cc-card" style="padding:12px;min-height:410px;display:flex;flex-direction:column;">
          <div id="ccomunes-observatorio-map" style="width:100%;height:390px;border-radius:10px;z-index:1;"></div>
        </div>

        <div v-if="seleccionada" class="cc-card" style="padding:24px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              <span class="cc-badge-amber">{{ seleccionada.macroregion }}</span>
              <span class="cc-badge-green">{{ seleccionada.eje }}</span>
            </div>
            <h2 style="font-size:1.28rem;font-weight:800;margin:0 0 8px;color:#0F172A;">{{ seleccionada.nombre }}</h2>
            <div style="font-size:0.86rem;font-weight:700;color:#1B5E20;margin-bottom:12px;">
              📍 {{ seleccionada.region }} · {{ seleccionada.periodo }}
            </div>
            <p style="font-size:0.92rem;color:#334155;line-height:1.6;margin:0 0 16px;">
              {{ seleccionada.descripcion }}
            </p>
          </div>
          <div style="border-top:1px solid #E2E8F0;padding-top:12px;font-size:0.82rem;color:#475569;">
            <div><strong>Articulación:</strong> {{ seleccionada.aliados }}</div>
            <div style="margin-top:4px;"><strong>Respaldo documental:</strong> {{ seleccionada.fuente }}</div>
            <div style="margin-top:4px;color:#64748B;">Coordenadas (Perú): {{ seleccionada.lat }}, {{ seleccionada.lng }}</div>
          </div>
        </div>
      </div>

      <!-- LISTADO DE TARJETAS GEORREFERENCIADAS -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px;">
        <div
          v-for="exp in filtradas"
          :key="exp.id"
          class="cc-card"
          @click="enfocarExperiencia(exp)"
          :style="{
            padding: '20px',
            cursor: 'pointer',
            border: seleccionada?.id === exp.id ? '2px solid #1B5E20' : '1px solid #E2E8F0'
          }"
        >
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span style="font-size:0.74rem;font-weight:700;color:#D97706;text-transform:uppercase;">{{ exp.macroregion }}</span>
            <span style="font-size:0.75rem;color:#64748B;font-weight:600;">{{ exp.periodo }}</span>
          </div>
          <h3 style="font-size:1rem;font-weight:800;margin:0 0 6px;color:#0F172A;">{{ exp.nombre }}</h3>
          <div style="font-size:0.8rem;font-weight:600;color:#1B5E20;margin-bottom:8px;">📍 {{ exp.region }}</div>
          <p style="font-size:0.84rem;color:#475569;line-height:1.5;margin:0;">{{ exp.descripcion }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

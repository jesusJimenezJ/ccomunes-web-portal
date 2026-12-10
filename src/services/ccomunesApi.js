import {
  INICIATIVAS_OBSERVATORIO_SEED,
  MAPEO_PERU_SEED,
  REPOSITORIO_PROPIO_SEED,
  BIBLIOTECA_SEED,
} from '../data/ccomunesData';

const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'local';
const FRAPPE_URL = import.meta.env.VITE_FRAPPE_URL || 'http://ccomunes.localhost:8080';

export const ccomunesApi = {
  async getObservatorio() {
    if (DATA_SOURCE === 'frappe') {
      const res = await fetch(`${FRAPPE_URL}/api/resource/Ccomunes Iniciativa Comunitaria?fields=["*"]&filters=[["publicado","=",1]]`);
      const json = await res.json();
      return json.data || [];
    }
    return JSON.parse(localStorage.getItem('cc_observatorio') || 'null') || INICIATIVAS_OBSERVATORIO_SEED;
  },

  async addIniciativaObservatorio(nueva) {
    const actuales = await this.getObservatorio();
    const registro = { ...nueva, id: `obs-${Date.now()}` };
    localStorage.setItem('cc_observatorio', JSON.stringify([registro, ...actuales]));
    return registro;
  },

  async getMapeoPeru() {
    if (DATA_SOURCE === 'frappe') {
      const res = await fetch(`${FRAPPE_URL}/api/resource/Ccomunes Registro Mapeo PSC?fields=["*"]&filters=[["publicado","=",1]]`);
      const json = await res.json();
      return json.data || [];
    }
    return JSON.parse(localStorage.getItem('cc_mapeo') || 'null') || MAPEO_PERU_SEED;
  },

  async addRegistroMapeo(nuevo) {
    const actuales = await this.getMapeoPeru();
    const registro = { ...nuevo, id: `map-${Date.now()}` };
    localStorage.setItem('cc_mapeo', JSON.stringify([registro, ...actuales]));
    return registro;
  },

  async getRepositorioPropio() {
    if (DATA_SOURCE === 'frappe') {
      const res = await fetch(`${FRAPPE_URL}/api/resource/Ccomunes Publicacion?fields=["*"]&filters=[["publicado","=",1]]`);
      const json = await res.json();
      return json.data || [];
    }
    return JSON.parse(localStorage.getItem('cc_repositorio') || 'null') || REPOSITORIO_PROPIO_SEED;
  },

  async getBiblioteca() {
    if (DATA_SOURCE === 'frappe') {
      const res = await fetch(`${FRAPPE_URL}/api/resource/Ccomunes Recurso Biblioteca?fields=["*"]&filters=[["publicado","=",1]]`);
      const json = await res.json();
      return json.data || [];
    }
    return JSON.parse(localStorage.getItem('cc_biblioteca') || 'null') || BIBLIOTECA_SEED;
  },
};

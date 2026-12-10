import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import InstitucionalView from '../views/InstitucionalView.vue';
import ProyectosSocialesView from '../views/ProyectosSocialesView.vue';
import ObservatorioView from '../views/ObservatorioView.vue';
import MapeoPeruView from '../views/MapeoPeruView.vue';
import RepositorioView from '../views/RepositorioView.vue';
import BibliotecaView from '../views/BibliotecaView.vue';
import ServiciosView from '../views/ServiciosView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/institucional', name: 'institucional', component: InstitucionalView },
  { path: '/proyectos-sociales', name: 'proyectos', component: ProyectosSocialesView },
  { path: '/observatorio', name: 'observatorio', component: ObservatorioView },
  { path: '/mapeo-peru', name: 'mapeo', component: MapeoPeruView },
  { path: '/repositorio', name: 'repositorio', component: RepositorioView },
  { path: '/biblioteca', name: 'biblioteca', component: BibliotecaView },
  { path: '/servicios', name: 'servicios', component: ServiciosView },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});


import './assets/tokens.css';
import './style.css';
import './assets/responsive.css';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

createApp(App).use(router).mount('#app');

// Seguimiento de rutas SPA para GoatCounter
if (typeof window !== 'undefined' && typeof router !== 'undefined') {
  router.afterEach((to) => {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({
        path: to.fullPath,
        title: document.title,
      });
    }
  });
}

<script setup>
defineProps({
  abierto: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['cerrar']);

const formEmbedUrl =
  'https://docs.google.com/forms/d/1HgWPIO46oTCn_ci1HrLOGoAIMi9O9DNYYJbz5XYIbLc/viewform?embedded=true';
const formDirectUrl =
  'https://docs.google.com/forms/d/1HgWPIO46oTCn_ci1HrLOGoAIMi9O9DNYYJbz5XYIbLc/';
</script>

<template>
  <Teleport to="body">
    <transition name="modal-fade">
      <div
        v-if="abierto"
        class="colabora-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Colabora con nosotros"
        @click.self="emit('cerrar')"
      >
        <div class="colabora-dialog">
          <div class="colabora-header">
            <div>
              <span class="colabora-badge">Red CCOMUNES</span>
              <h3 class="colabora-title">Colabora con nosotros</h3>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <a
                :href="formDirectUrl"
                target="_blank"
                rel="noopener"
                class="cc-btn cc-btn-outline"
                style="padding:6px 12px;font-size:0.78rem;"
              >
                Abrir en pestaña nueva ↗
              </a>
              <button
                type="button"
                class="colabora-close"
                aria-label="Cerrar ventana"
                @click="emit('cerrar')"
              >
                ✕
              </button>
            </div>
          </div>

          <div class="colabora-body">
            <iframe style="width:100%;height:74vh;min-height:520px;border:0;flex:1;display:block;"
              :src="formEmbedUrl"
              title="Formulario Colabora con nosotros - CCOMUNES"
              width="100%"
              height="100%"
              frameborder="0"
              marginheight="100%"
              marginwidth="0"
            >
              Cargando formulario…
            </iframe>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.colabora-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(9, 9, 11, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.colabora-dialog {
  width: 100%;
  max-width: 760px;
  height: min(86vh, 740px);
  background: #FFFFFF;
  border: 1px solid #E4E4E7;
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 28px 60px -15px rgba(0, 0, 0, 0.45);
}

.colabora-header {
  padding: 14px 20px;
  background: #FAF8F5;
  border-bottom: 1px solid #E4E4E7;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.colabora-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #1B5E20;
  margin-bottom: 2px;
}

.colabora-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 800;
  margin: 0;
  color: #111827;
}

.colabora-close {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid #D4D4D8;
  background: #FFFFFF;
  color: #18181B;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.colabora-close:hover {
  background: #F4F4F5;
}

.colabora-body {
  flex: 1;
  width: 100%;
  background: #FFFFFF;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>


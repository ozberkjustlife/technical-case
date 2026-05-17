<template>
  <div class="modal-overlay">
    <div class="modal-backdrop"></div>
    <div class="modal-content">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal-overlay {
  z-index: 50;
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: modal-fade-in 0.25s ease;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(26, 26, 46, 0.65);
  backdrop-filter: blur(6px);
}

.modal-content {
  z-index: 1;
  position: relative;
  width: 100%;
  max-width: 26rem;
  animation: modal-slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modal-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modal-slide-up {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>

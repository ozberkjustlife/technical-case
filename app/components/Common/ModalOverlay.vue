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
  align-items: center;
  display: flex;
  justify-content: center;
}
.modal-backdrop {
  background-color: #6b7280;
  opacity: 0.75;
  inset: 0;
  position: absolute;
}

.modal-content {
  z-index: 1;
  position: relative;
}
</style>

<template>
  <div class="modal-overlay">
    <slot />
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
  background-color: #6b7280;
  opacity: 0.75;
}
</style>

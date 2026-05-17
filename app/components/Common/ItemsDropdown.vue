<script setup lang="ts">
const isOpen = ref(false);

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const handleAction = (action: string) => {
  console.log(action);
  isOpen.value = false;
};
</script>

<template>
  <div class="dropdown">
    <button class="dropdown-trigger" @click="toggleDropdown">Options</button>

    <div v-if="isOpen" class="dropdown-menu">
      <button class="dropdown-item" @click="handleAction('Edit')">Edit</button>

      <button class="dropdown-item" @click="handleAction('Delete')">
        Delete
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-trigger {
  padding: 10px 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: white;
  cursor: pointer;

  &:hover {
    background-color: #f9fafb;
  }
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;

  min-width: 160px;
  padding: 8px;

  background-color: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;

  display: flex;
  flex-direction: column;
  gap: 4px;

  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.08);
}

.dropdown-item {
  padding: 10px 12px;
  border: none;
  border-radius: 6px;
  background: transparent;

  text-align: left;
  cursor: pointer;

  &:hover {
    background-color: #f3f4f6;
  }
}
</style>

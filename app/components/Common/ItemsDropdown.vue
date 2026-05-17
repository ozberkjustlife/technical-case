<script setup lang="ts">
const isOpen = ref(false);
const { user, logUserOut } = useAuth();

const userFullName = computed(() => {
  if (!user.value) return "";
  return `${user.value.firstName} ${user.value.surName ?? ""}`.trim();
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const handleUserLogout = () => {
  isOpen.value = false;
  logUserOut();
};
</script>

<template>
  <div class="dropdown">
    <button class="dropdown-trigger dropdown-user" @click="toggleDropdown">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        height="20"
        width="20"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
        />
      </svg>
      {{ userFullName }}
    </button>

    <div v-if="isOpen" class="dropdown-menu">
      <button class="dropdown-item" @click="handleUserLogout">Logout</button>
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
.dropdown-user {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;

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

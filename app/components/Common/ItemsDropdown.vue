<script setup lang="ts">
const dropdownRef = ref<HTMLElement | null>(null);
const isOpen = ref(false);
const { user, logUserOut } = useAuth();

const userFullName = computed(() => {
  if (!user.value) return "";
  return `${user.value.firstName} ${user.value.surName ?? ""}`.trim();
});

const userInitial = computed(() => {
  return user.value?.firstName?.charAt(0).toUpperCase() ?? "U";
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const closeDropdown = () => {
  isOpen.value = false;
};

const handleUserLogout = () => {
  closeDropdown();
  logUserOut();
};

const onDocumentClick = (event: MouseEvent) => {
  if (!dropdownRef.value?.contains(event.target as Node)) {
    closeDropdown();
  }
};

onMounted(() => document.addEventListener("click", onDocumentClick));
onUnmounted(() => document.removeEventListener("click", onDocumentClick));
</script>

<template>
  <div ref="dropdownRef" class="user-dropdown">
    <button
      type="button"
      class="user-dropdown__trigger"
      :class="{ 'user-dropdown__trigger--open': isOpen }"
      :aria-expanded="isOpen"
      aria-haspopup="menu"
      @click.stop="toggleDropdown"
    >
      <span class="user-dropdown__avatar">{{ userInitial }}</span>
      <span class="user-dropdown__name">{{ userFullName }}</span>
      <svg
        class="user-dropdown__chevron"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <Transition name="user-dropdown-menu">
      <div v-if="isOpen" class="user-dropdown__menu" role="menu">
        <div class="user-dropdown__menu-accent" aria-hidden="true" />

        <div class="user-dropdown__profile">
          <span class="user-dropdown__profile-avatar">{{ userInitial }}</span>
          <div class="user-dropdown__profile-info">
            <span class="user-dropdown__profile-name">{{ userFullName }}</span>
            <span class="user-dropdown__profile-email">{{ user?.email }}</span>
          </div>
        </div>

        <div class="user-dropdown__divider" role="separator" />

        <button
          type="button"
          class="user-dropdown__item user-dropdown__item--logout"
          role="menuitem"
          @click="handleUserLogout"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fill-rule="evenodd"
              d="M3 4.25A2.25 2.25 0 0 1 5.25 2h5.5A2.25 2.25 0 0 1 13 4.25v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 0-.75-.75h-5.5a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 1 1.5 0v2A2.25 2.25 0 0 1 10.75 18h-5.5A2.25 2.25 0 0 1 3 15.75V4.25Zm7.72 4.97a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H9a.75.75 0 0 1 0-1.5h2.44l-1.72-1.72a.75.75 0 0 1 0-1.06Z"
              clip-rule="evenodd"
            />
          </svg>
          Logout
        </button>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss" scoped>
$brand-navy: #1a1a2e;
$brand-red: #e94560;
$brand-red-dark: #c73550;
$text-primary: #0f172a;
$text-muted: #64748b;

.user-dropdown {
  position: relative;
  margin-left: auto;
  flex-shrink: 0;

  &__trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem 0.625rem 0.25rem 0.25rem;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.06);
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease,
      transform 0.2s ease;

    &:hover,
    &--open {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.2);
    }

    &:hover {
      transform: translateY(-1px);
    }

    &:active {
      transform: translateY(0);
    }

    &:focus-visible {
      outline: 2px solid $brand-red;
      outline-offset: 2px;
    }
  }

  &__avatar {
    flex-shrink: 0;
    width: 1.75rem;
    height: 1.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, $brand-red 0%, $brand-red-dark 100%);
    color: #ffffff;
    font-size: 0.75rem;
    font-weight: 700;
    border-radius: 9999px;
    box-shadow: 0 2px 8px rgba(233, 69, 96, 0.35);
  }

  &__name {
    max-width: 8rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    @media (max-width: 480px) {
      display: none;
    }
  }

  &__chevron {
    width: 1rem;
    height: 1rem;
    color: rgba(255, 255, 255, 0.6);
    transition: transform 0.2s ease;
  }

  &__trigger--open &__chevron {
    transform: rotate(180deg);
    color: rgba(255, 255, 255, 0.9);
  }

  &__menu {
    position: absolute;
    top: calc(100% + 0.5rem);
    right: 0;
    z-index: 50;
    min-width: 15rem;
    overflow: hidden;
    background: linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
    border: 1px solid rgba(15, 23, 42, 0.06);
    border-radius: 0.75rem;
    box-shadow:
      0 0 0 1px rgba(15, 23, 42, 0.04),
      0 16px 32px -8px rgba(26, 26, 46, 0.2),
      0 8px 16px -6px rgba(233, 69, 96, 0.1);
  }

  &__menu-accent {
    height: 3px;
    background: linear-gradient(90deg, $brand-navy 0%, $brand-red 100%);
  }

  &__profile {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.875rem 1rem;
  }

  &__profile-avatar {
    flex-shrink: 0;
    width: 2.25rem;
    height: 2.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, $brand-red 0%, $brand-red-dark 100%);
    color: #ffffff;
    font-size: 0.875rem;
    font-weight: 700;
    border-radius: 0.5rem;
    box-shadow: 0 4px 12px rgba(233, 69, 96, 0.25);
  }

  &__profile-info {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    min-width: 0;
  }

  &__profile-name {
    font-size: 0.875rem;
    font-weight: 600;
    color: $text-primary;
    letter-spacing: -0.01em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__profile-email {
    font-size: 0.75rem;
    color: $text-muted;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__divider {
    height: 1px;
    margin: 0 0.75rem;
    background: #e2e8f0;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    width: calc(100% - 1rem);
    margin: 0.5rem;
    padding: 0.625rem 0.75rem;
    border: none;
    border-radius: 0.5rem;
    background: transparent;
    font-size: 0.875rem;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;

    svg {
      width: 1.125rem;
      height: 1.125rem;
    }

    &--logout {
      color: $brand-red;

      &:hover {
        background: rgba(233, 69, 96, 0.08);
        color: $brand-red-dark;
      }

      &:focus-visible {
        outline: 2px solid $brand-red;
        outline-offset: 1px;
      }
    }
  }
}

.user-dropdown-menu-enter-active,
.user-dropdown-menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.user-dropdown-menu-enter-from,
.user-dropdown-menu-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}
</style>

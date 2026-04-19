<script setup lang="ts">
import type { FetchError } from 'ofetch'
import type { LoginPayload, LoginSuccessResponse } from '~/types/auth'

const { isOpen, articleTitle, closeLoginModal } = useLoginModal()
const { setUser } = useAuth()

const credentials = reactive<LoginPayload>({
  email: '',
  password: '',
})

const isSubmitting = ref(false)
const errorMessage = ref('')

const contextualMessage = computed(() => {
  if (!articleTitle.value) {
    return null
  }

  return `Sign in to easily read more articles like "${articleTitle.value}"`
})

async function submitLogin() {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    const response = await $fetch<LoginSuccessResponse>('/api/auth/login', {
      method: 'POST',
      body: credentials,
    })

    setUser(response.user)
    closeModal()
  }
  catch (error) {
    const fetchError = error as FetchError<{ statusMessage?: string, message?: string }>
    errorMessage.value = fetchError.data?.statusMessage || fetchError.data?.message || 'Unable to sign in. Please try again.'
  }
  finally {
    isSubmitting.value = false
  }
}

function resetForm() {
  credentials.email = ''
  credentials.password = ''
  errorMessage.value = ''
}

function closeModal() {
  closeLoginModal()
  resetForm()
}

watch(isOpen, (nextIsOpen) => {
  if (!nextIsOpen) {
    resetForm()
  }
})

useHead({
  bodyAttrs: {
    class: computed(() => isOpen.value ? 'modal-open' : undefined),
  },
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="login-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      @click.self="closeModal"
    >
      <div class="login-modal__card">
        <button
          type="button"
          class="login-modal__close"
          aria-label="Close login modal"
          @click="closeModal"
        >
          x
        </button>

        <p v-if="contextualMessage" class="login-modal__context">
          {{ contextualMessage }}
        </p>

        <h2 id="login-modal-title" class="login-modal__title">
          Sign in to NewsHub
        </h2>

        <p class="login-modal__subtitle">
          Use the demo account configured for this project.
        </p>

        <form class="login-modal__form" @submit.prevent="submitLogin">
          <label class="login-modal__field">
            <span>Email</span>
            <input
              v-model.trim="credentials.email"
              type="email"
              autocomplete="email"
              placeholder="editor@newshub.local"
              required
            >
          </label>

          <label class="login-modal__field">
            <span>Password</span>
            <input
              v-model="credentials.password"
              type="password"
              autocomplete="current-password"
              placeholder="Enter password"
              required
            >
          </label>

          <p v-if="errorMessage" class="login-modal__error">
            {{ errorMessage }}
          </p>

          <button
            type="submit"
            class="login-modal__submit"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? 'Signing in...' : 'Login' }}
          </button>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
.login-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 24px 16px;
  background-color: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(6px);
}

.login-modal__card {
  position: relative;
  width: min(100%, 440px);
  padding: 32px;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.28);
}

.login-modal__close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  color: #64748b;
  font-size: 1.5rem;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: #f1f5f9;
    color: #0f172a;
  }
}

.login-modal__context {
  margin-bottom: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #fff1f2;
  color: #be123c;
  font-size: 0.95rem;
  line-height: 1.5;
}

.login-modal__title {
  color: #0f172a;
  font-size: 1.625rem;
}

.login-modal__subtitle {
  margin-top: 8px;
  color: #64748b;
}

.login-modal__form {
  display: grid;
  gap: 16px;
  margin-top: 24px;
}

.login-modal__field {
  display: grid;
  gap: 8px;
  color: #334155;
  font-size: 0.95rem;
  font-weight: 600;

  input {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    font: inherit;
    color: #0f172a;
    background-color: #ffffff;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:focus {
      outline: none;
      border-color: #e94560;
      box-shadow: 0 0 0 4px rgba(233, 69, 96, 0.16);
    }
  }
}

.login-modal__error {
  color: #b91c1c;
  font-size: 0.875rem;
}

.login-modal__submit {
  width: 100%;
  padding: 12px 16px;
  border-radius: 10px;
  background: #e94560;
  color: #ffffff;
  font-size: 1rem;
  font-weight: 700;
  transition: background-color 0.2s ease, transform 0.2s ease;

  &:hover:not(:disabled) {
    background-color: #c73550;
    transform: translateY(-1px);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.7;
  }
}

@media (max-width: 640px) {
  .login-modal__card {
    padding: 24px;
  }
}
</style>

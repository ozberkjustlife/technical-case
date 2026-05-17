<script setup lang="ts">
import InputBox from "./Common/InputBox.vue";
import { validateUserCredentials } from "../validations/loginValidations";
import type { AuthUser } from "../types/auth";

const { login } = useAuth();
const { newsArticleTitle, setLoginModalVisibility } = useLoginModal();
const route = useRoute();

const showArticleTitle = ref<boolean>(false);
const isLoginLoading = ref<boolean>(false);
onMounted(() => {
  if (route.name === "news-id") {
    showArticleTitle.value = true;
  }
});

const email = ref("");
const password = ref("");

const errors = {
  email: ref(""),
  password: ref(""),
};
const loginError = ref("");
const handleUserSignIn = async () => {
  try {
    isLoginLoading.value = true;
    loginError.value = "";
    const signInPayload: AuthUser = {
      email: email.value,
      password: password.value,
    };

    const validationsResult = await validateUserCredentials(signInPayload);
    if (!validationsResult.isValid) {
      errors.email.value = validationsResult.errors.email;
      errors.password.value = validationsResult.errors.password;

      return;
    }
    errors.email.value = "";
    errors.password.value = "";
    const response = await login(signInPayload);

    if (response === "Incorrect credentials") {
      loginError.value = "Incorrect email or password. Please try again.";
      return;
    }
    setLoginModalVisibility(false);
  } catch (er) {
    console.error(er);
  } finally {
    isLoginLoading.value = false;
  }
};
</script>
<template>
  <div class="sign-in-modal">
    <div class="sign-in-modal__accent" aria-hidden="true" />

    <header class="sign-in-modal__header">
      <div class="sign-in-modal__brand">
        <span class="sign-in-modal__logo">N</span>
        <div class="sign-in-modal__headline">
          <h2 class="sign-in-modal__title">Welcome back</h2>
          <p class="sign-in-modal__subtitle">Sign in to NewsHub</p>
        </div>
      </div>
      <button
        type="button"
        class="sign-in-modal__close"
        aria-label="Close sign in"
        @click="setLoginModalVisibility(false)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          width="20"
          height="20"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </header>

    <div v-if="showArticleTitle" class="sign-in-modal__callout">
      <svg
        class="sign-in-modal__callout-icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h10.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25H6.75a2.25 2.25 0 0 1-2.25-2.25V6.75ZM8.25 9.75a.75.75 0 0 0 0 1.5h7.5a.75.75 0 0 0 0-1.5h-7.5Zm0 3.75a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5h-4.5Z"
        />
      </svg>
      <p class="sign-in-modal__callout-text">
        Sign in to easily read more articles like
        <span class="sign-in-modal__callout-article"
          >"{{ newsArticleTitle }}"</span
        >
      </p>
    </div>

    <div class="sign-in-modal__form">
      <input-box
        type="email"
        v-model="email"
        label="Email"
        autocomplete="off"
        :error="errors.email.value"
      />
      <input-box
        type="password"
        v-model="password"
        label="Password"
        autocomplete="off"
        :error="errors.password.value"
      />
      <p
        v-if="loginError"
        class="sign-in-modal__login-error"
        role="alert"
      >
        {{ loginError }}
      </p>
      <button
        type="button"
        class="sign-in-modal__submit"
        :class="{ 'sign-in-modal__submit--loading': isLoginLoading }"
        :disabled="isLoginLoading"
        :aria-busy="isLoginLoading"
        @click="handleUserSignIn"
      >
        <span
          v-if="isLoginLoading"
          class="sign-in-modal__loader"
          aria-hidden="true"
        />
        <span>{{ isLoginLoading ? "Signing in…" : "Sign in" }}</span>
        <svg
          v-if="!isLoginLoading"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
$brand-navy: #1a1a2e;
$brand-red: #e94560;
$brand-red-dark: #c73550;
$text-primary: #0f172a;
$text-muted: #64748b;

.sign-in-modal {
  position: relative;
  width: 100%;
  max-width: 26rem;
  overflow: hidden;
  padding: 1.75rem 1.75rem 1.875rem;
  background: linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 1rem;
  box-shadow:
    0 0 0 1px rgba(15, 23, 42, 0.04),
    0 24px 48px -12px rgba(26, 26, 46, 0.25),
    0 12px 24px -8px rgba(233, 69, 96, 0.12);

  @media (max-width: 480px) {
    padding: 1.5rem 1.25rem 1.625rem;
    border-radius: 0.875rem;
  }

  &__accent {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, $brand-navy 0%, $brand-red 100%);
  }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 0.25rem;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    min-width: 0;
  }

  &__logo {
    flex-shrink: 0;
    width: 2.5rem;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, $brand-red 0%, $brand-red-dark 100%);
    color: #ffffff;
    font-size: 1.125rem;
    font-weight: 700;
    border-radius: 0.625rem;
    box-shadow: 0 4px 12px rgba(233, 69, 96, 0.35);
  }

  &__headline {
    min-width: 0;
  }

  &__title {
    margin: 0;
    font-size: 1.375rem;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.03em;
    color: $text-primary;
  }

  &__subtitle {
    margin: 0.125rem 0 0;
    font-size: 0.8125rem;
    font-weight: 500;
    color: $text-muted;
    letter-spacing: 0.01em;
  }

  &__close {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    padding: 0;
    border: none;
    border-radius: 9999px;
    background: rgba(15, 23, 42, 0.06);
    color: $text-muted;
    cursor: pointer;
    transition:
      color 0.2s ease,
      background-color 0.2s ease,
      transform 0.2s ease;

    &:hover {
      color: $text-primary;
      background: rgba(15, 23, 42, 0.1);
      transform: scale(1.05);
    }

    &:focus-visible {
      outline: 2px solid $brand-red;
      outline-offset: 2px;
    }
  }

  &__callout {
    display: flex;
    gap: 0.75rem;
    margin-top: 1.25rem;
    padding: 0.875rem 1rem;
    background: linear-gradient(
      135deg,
      rgba(233, 69, 96, 0.08) 0%,
      rgba(26, 26, 46, 0.04) 100%
    );
    border: 1px solid rgba(233, 69, 96, 0.15);
    border-radius: 0.75rem;
    border-left: 3px solid $brand-red;
  }

  &__callout-icon {
    flex-shrink: 0;
    width: 1.25rem;
    height: 1.25rem;
    margin-top: 0.125rem;
    color: $brand-red;
  }

  &__callout-text {
    margin: 0;
    font-size: 0.8125rem;
    line-height: 1.5;
    color: $text-muted;
  }

  &__callout-article {
    display: block;
    margin-top: 0.25rem;
    font-size: 0.875rem;
    font-weight: 600;
    color: $text-primary;
    line-height: 1.4;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 1.125rem;
    margin-top: 1.5rem;

    :deep(.input-box) {
      gap: 0.5rem;
    }

    :deep(.input-box__label) {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #475569;
    }

    :deep(.input-box__field) {
      padding: 0.75rem 0.875rem;
      font-size: 0.9375rem;
      background-color: #ffffff;
      border: 1.5px solid #e2e8f0;
      border-radius: 0.625rem;
      transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease,
        background-color 0.2s ease;

      &::placeholder {
        color: #94a3b8;
      }

      &:hover {
        border-color: #cbd5e1;
      }

      &:focus {
        border-color: $brand-red;
        box-shadow: 0 0 0 4px rgba(233, 69, 96, 0.12);
      }
    }
  }

  &__login-error {
    margin: -0.5rem 0 0;
    font-size: 0.8125rem;
    line-height: 1.25rem;
    color: #ef4444;
  }

  &__submit {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    margin-top: 0.5rem;
    padding: 0.875rem 1.5rem;
    border: none;
    border-radius: 0.625rem;
    background: linear-gradient(135deg, $brand-red 0%, $brand-red-dark 100%);
    color: #ffffff;
    font-size: 0.9375rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    cursor: pointer;
    box-shadow:
      0 4px 14px rgba(233, 69, 96, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.15);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      filter 0.2s ease;

    svg {
      width: 1.125rem;
      height: 1.125rem;
      transition: transform 0.2s ease;
    }

    &:hover {
      filter: brightness(1.05);
      transform: translateY(-2px);
      box-shadow:
        0 8px 20px rgba(233, 69, 96, 0.45),
        inset 0 1px 0 rgba(255, 255, 255, 0.15);

      svg {
        transform: translateX(3px);
      }
    }

    &:active {
      transform: translateY(0);
      box-shadow: 0 2px 8px rgba(233, 69, 96, 0.35);
    }

    &:focus-visible {
      outline: 2px solid $brand-navy;
      outline-offset: 3px;
    }

    &--loading {
      cursor: wait;
      pointer-events: none;
      filter: none;
      transform: none;
      box-shadow:
        0 4px 14px rgba(233, 69, 96, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.15);
    }

    &:disabled {
      opacity: 0.92;
    }
  }

  &__loader {
    width: 1.125rem;
    height: 1.125rem;
    border: 2px solid rgba(255, 255, 255, 0.35);
    border-top-color: #ffffff;
    border-radius: 50%;
    animation: sign-in-spin 0.65s linear infinite;
  }
}

@keyframes sign-in-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

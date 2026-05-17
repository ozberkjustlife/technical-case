<script setup lang="ts">
import InputBox from "./Common/InputBox.vue";
import { validateUserCredentials } from "../validations/loginValidations";
import type { AuthUser } from "../types/auth";

const { login } = useAuth();
const { newsArticleTitle, setLoginModalVisibility } = useLoginModal();
const route = useRoute();

const showArticleTitle = ref<boolean>(false);
onMounted(() => {
  console.log(route);
  if (route.name == "news-id") {
    showArticleTitle.value = true;
  }
});
const email = ref("");
const password = ref("");

const errors = {
  email: ref(""),
  password: ref(""),
};
const handleUserSignIn = async () => {
  try {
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

    if (response == "Incorrect credentials") {
      // add a error state to modal to indicate incorrect credentials
    }
  } catch (er) {
    console.error(er);
  }
};
</script>
<template>
  <div class="input-modal">
    <div class="signIn-header">
      <span class="title">Sign in to NewsHub</span>
      <button
        type="button"
        class="closeForm-btn"
        aria-label="Close sign in"
        @click="setLoginModalVisibility(false)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          width="24"
          height="24"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
    <div v-if="showArticleTitle">
      Sign in to easily read more articles like "{{ newsArticleTitle }}"
    </div>
    <div class="signIn-content">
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
      <button class="signIn-btn" @click="handleUserSignIn">Sign in</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.input-modal {
  background-color: white;
  padding: 36px 28px;
  border-radius: 0.375rem;
  max-width: 36rem;
  min-width: 30rem;
  display: inline-block;
  opacity: 100%;
}

.signIn-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .title {
    font-size: 1.25rem;
    line-height: 1.5rem;
    font-weight: 600;
    color: #111827;
  }
}

.signIn-content {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.closeForm-btn {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  background: none;
  color: #6b7280;
  cursor: pointer;

  svg {
    display: block;
    width: 1.25rem;
    height: 1.25rem;
  }

  &:hover {
    color: #334155;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
}

.signIn-btn {
  padding: 12px 24px;
  background-color: #e94560;
  color: #ffffff;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background-color: #c73550;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
}
</style>

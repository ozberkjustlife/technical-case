<script setup lang="ts">
import InputBox from "./Common/InputBox.vue";
const email = ref(null);
const password = ref(null);
</script>
<template>
  <div class="input-modal">
    <div class="signIn-header">
      <span class="title">Sign in to NewsHub</span>
      <!-- add close icon here -->
    </div>
    <div class="signIn-content">
      <input-box
        type="email"
        v-model="email"
        label="Email"
        :autocomplete="false"
      />
      <input-box
        type="password"
        v-model="password"
        label="Password"
        :autocomplete="false"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.input-modal {
  background-color: white;
  padding: 16px 20px;
  border-radius: 0.375rem;
  max-width: 36rem;
  min-width: 30rem;
  display: inline-block;
  opacity: 100%;
}

.signIn-header {
  display: flex;
  justify-content: space-between;

  .title {
    font-size: 1rem;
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

//     font-size: 0.875rem;
// line-height: 1.25rem;
</style>

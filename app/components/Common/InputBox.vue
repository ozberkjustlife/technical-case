<script setup lang="ts">
const value = defineModel<string>({ default: "" });
type InputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "tel"
  | "url"
  | "number";
const props = withDefaults(
  defineProps<{
    label: string;
    error?: string;
    type?: InputType;
    isRequired?: boolean;
    autocomplete?: string;
  }>(),
  {
    isRequired: false,
    autocomplete: true,
  },
);

const inputId = useId();
const hasError = computed(() => props.error?.length > 0);
</script>

<template>
  <div class="input-box" :class="{ 'input-box--error': hasError }">
    <label :for="inputId" class="input-box__label">
      {{ label }}
      <span v-if="isRequired" class="input-box__required" aria-hidden="true"
        >*</span
      >
    </label>

    <input
      :id="inputId"
      v-model="value"
      class="input-box__field"
      :type="type"
      :autocomplete="autocomplete"
      :aria-invalid="hasError || undefined"
      :aria-describedby="hasError ? `${inputId}-error` : undefined"
    />

    <p
      v-if="hasError"
      :id="`${inputId}-error`"
      class="input-box__error"
      role="alert"
    >
      {{ error }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
.input-box {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 100%;
}

.input-box__label {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: #374151;
}

.input-box__required {
  margin-left: 0.125rem;
  color: #ef4444; // red-500
}

.input-box__field {
  width: 100%;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus {
    border-color: #0ea5e9;
    box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.15);
  }
}

.input-box--error .input-box__field {
  border-color: #ef4444;

  &:focus {
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
  }
}

.input-box__error {
  margin: 0;
  font-size: 0.75rem;
  line-height: 1rem;
  color: #ef4444; // red-500
}
</style>

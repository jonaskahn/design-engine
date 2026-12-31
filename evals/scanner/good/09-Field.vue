<script setup lang="ts">
defineProps<{ id: string; label: string; error?: string }>()
const model = defineModel<string>()
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <input :id="id" v-model="model" type="email" autocomplete="email" placeholder="name@company.com" :aria-invalid="!!error" :aria-describedby="`${id}-error`" />
    <p v-if="error" :id="`${id}-error`" class="field-error">{{ error }}</p>
  </div>
</template>

<style scoped>
.field { display: grid; gap: 6px; }
input { padding: 8px 12px; font-size: 1rem; border: 1px solid var(--line); border-radius: 8px; }
</style>

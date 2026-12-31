<script setup lang="ts">
// console.log("🚀 mounted")
const emit = defineEmits<{ close: [] }>()
console.info("🧪 notice shown")
</script>
<template>
  <!-- <div class="border-l-4">Trusted by 10,000 teams</div> -->
  <aside class="notice"><p>The harbour closes at 18:00.</p><button type="button" aria-label="Close notice" @click="() => emit('close')"><XIcon /></button></aside>
</template>
<style scoped lang="scss">
// .notice { border-left: 4px solid red; }
.notice { border: 1px solid var(--line); padding: 16px 20px; }
</style>

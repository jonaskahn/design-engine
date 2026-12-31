<template>
  <div class="divide-y divide-line">
    <div v-for="order in orders" :key="order.id" class="border-b px-4 py-3">{{ order.name }}</div>
  </div>
  <div class="rounded-b-lg border-x border-b p-4">{{ note }}</div>
</template>
<style lang="scss">
.dropdown-divider { border-top: 1px solid var(--line); }
.line-item {
  padding: 8px;
  .dark & { border-bottom: 1px solid var(--line); }
}
</style>

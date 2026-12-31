<script lang="ts">
  import { X } from "phosphor-svelte";
  let { open = $bindable(false), title, children } = $props();
</script>

<dialog {open} aria-labelledby="dlg-title" class="dialog">
  <header class="dialog-header">
    <h2 id="dlg-title">{title}</h2>
    <button type="button" aria-label="Close" onclick={() => (open = false)}><X size={20} /></button>
  </header>
  {@render children()}
</dialog>

<style>
  .dialog { padding: 24px; border: 1px solid var(--line); border-radius: 12px; max-width: min(92vw, 520px); }
  button { min-width: 40px; min-height: 40px; }
</style>

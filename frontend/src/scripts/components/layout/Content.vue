<script setup lang="ts">
  /* */
</script>

<template>
  <main class="Content">
    <slot />
  </main>
</template>

<style scoped lang="scss">
  @use 'styles/variables' as v;

  .Content {
    flex: 1;
    padding: v.toVU(3) v.toVU(5);
  }
</style>

<script setup lang="ts">
  /* */
</script>

<template>
  <div class="Box">
    <slot />
  </div>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;

  .Box {
    background: color.$surface;
    box-shadow: v.$shadow-default;
    border-radius: v.$radius-default;
  }
</style>

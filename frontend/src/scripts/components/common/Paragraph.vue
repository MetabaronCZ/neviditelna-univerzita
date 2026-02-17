<script setup lang="ts">
  /* */
</script>

<template>
  <p class="Paragraph">
    <slot />
  </p>
</template>

<style scoped lang="scss">
  @use 'styles/typography' as text;

  .Paragraph {
    @include text.base;
  }
</style>

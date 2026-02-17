<script setup lang="ts">
  /* */
</script>

<template>
  <nav class="MainMenu">
    <div>-main-menu-</div>
  </nav>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;

  .MainMenu {
    flex: 1;
    width: v.$main-menu-width;
    border-right: v.$border-grey;
    background: color.$surface;
  }
</style>

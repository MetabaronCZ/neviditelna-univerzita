<script setup lang="ts">
  import Header from 'components/layout/Header.vue';
  import Footer from 'components/layout/Footer.vue';
</script>

<template>
  <div class="Layout">
    <Header />

    <main class="Layout-content">
      <slot />
    </main>

    <Footer />
  </div>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variable' as v;

  .Layout {
    display: flex;
    flex-direction: column;
    gap: v.toVU(2);
    width: 100%;
    min-width: v.$page-min-width;
    min-height: 100vh;
    padding: v.toVU(2);
    background: color.$background;

    &-content {
      flex: 1;
    }
  }
</style>

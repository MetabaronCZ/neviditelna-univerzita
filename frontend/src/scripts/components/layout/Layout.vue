<script setup lang="ts">
  import { ref } from 'vue';
  import Header from 'components/layout/Header.vue';
  import Footer from 'components/layout/Footer.vue';
  import Content from 'components/layout/Content.vue';
  import MainMenu from 'components/menu/MainMenu.vue';

  const menuOpened = ref(true);

  const toggleMenu = (): void => {
    menuOpened.value = !menuOpened.value;
  };
</script>

<template>
  <div class="Layout">
    <Header @menu-toggle="toggleMenu" />

    <div class="Layout-columns">
      <div class="Layout-columns-sidebar">
        <MainMenu v-if="menuOpened" />
      </div>

      <div class="Layout-columns-main">
        <Content>
          <slot />
        </Content>

        <Footer />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;

  .Layout {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: v.$page-min-width;
    min-height: 100vh;
    background: color.$background;

    &-columns {
      flex: 1;
      display: flex;
      flex-direction: row;

      &-sidebar {
        display: flex;
        flex-direction: column;
      }

      &-main {
        flex: 1;
        display: flex;
        min-width: 0; // fix content overflow
        flex-direction: column;
      }
    }
  }
</style>

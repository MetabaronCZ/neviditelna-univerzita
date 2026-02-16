<script setup lang="ts">
  import { TranslationComponent } from 'i18next-vue';
  import Link from 'components/common/Link.vue';

  const author = 'https://github.com/MetabaronCZ';
  const authorUrl = 'https://github.com/MetabaronCZ';
  const year = new Date().getFullYear();
</script>

<template>
  <footer class="Footer">
    <TranslationComponent :translation="$t('copyright')">
      <template #year>{{ year }}</template>
      <template #author>
        <Link :href="authorUrl" external>{{ author }}</Link>
      </template>
    </TranslationComponent>
  </footer>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/typography';

  .Footer {
    @include typography.text-small;
    color: color.$disabled;
    text-align: center;
  }
</style>

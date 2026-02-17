<script setup lang="ts">
  import { TranslationComponent, useTranslation } from 'i18next-vue';
  import Link from 'components/common/Link.vue';

  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const author = 'https://github.com/MetabaronCZ';
  const authorUrl = 'https://github.com/MetabaronCZ';
</script>

<template>
  <footer class="Footer">
    <TranslationComponent :translation="t('copyright')">
      <template #year>{{ year }}</template>
      <template #author>
        <Link :href="authorUrl" external>{{ author }}</Link>
      </template>
    </TranslationComponent>
  </footer>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/typography' as text;
  @use 'styles/variables' as v;

  .Footer {
    @include text.base;
    color: color.$grey-dark;
    padding: v.toVU(1) v.toVU(5);
    text-align: center;
  }
</style>

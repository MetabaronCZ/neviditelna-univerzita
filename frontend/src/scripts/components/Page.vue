<script setup lang="ts">
  import { watchEffect } from 'vue';
  import { useTranslation } from 'i18next-vue';
  import Layout from 'components/layout/Layout.vue';

  const { t } = useTranslation();

  const props = defineProps<{
    readonly title: string;
  }>();

  watchEffect(() => {
    const appName = t('app.name');
    document.title = props.title ? `${props.title} | ${appName}` : appName;
  });
</script>

<template>
  <Layout>
    <slot />
  </Layout>
</template>

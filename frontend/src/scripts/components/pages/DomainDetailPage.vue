<script setup lang="ts">
  import { ref } from 'vue';
  import Page from 'components/Page.vue';
  const title = ref('AAA');
</script>

<template>
  <!--
  const { data, isLoading, isError } = client.useTestQuery();
  return (
    <Page title={t('page.home')}>
      {isLoading ? (
        <Loader />
      ) : isError ? (
        <Paragraph>{t('error.fetch')}</Paragraph>
      ) : (
        <Paragraph>
          ({data}) - Lorem ipsum dolor, sit amet consectetur adipisicing elit.
          Earum dolorum sint nisi cupiditate dolores hic quibusdam veniam.
          Laborum, sunt, nam sequi laudantium iure quaerat repudiandae
          aspernatur consectetur dolor eius natus.
        </Paragraph>
      )}
    </Page>
  );
  -->
  <Page :title="title">
    <p>DOMAIN DETAIL</p>
  </Page>
</template>

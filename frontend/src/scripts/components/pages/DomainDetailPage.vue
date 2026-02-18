<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue';
  import { useTranslation } from 'i18next-vue';

  import { Logger } from 'modules/logger';
  import { router } from 'modules/router';
  import { useGetDomainDetail } from 'modules/api';
  import {
    viewModeParam,
    DomainDetailViewMode,
    getDomainDetailViewMode,
  } from 'modules/domain';

  import Page from 'components/Page.vue';
  import Grid from 'components/common/Grid.vue';
  import Switch from 'components/forms/Switch.vue';
  import Loader from 'components/common/Loader.vue';
  import Heading from 'components/common/Heading.vue';
  import ErrorBox from 'components/common/ErrorBox.vue';
  import FormField from 'components/forms/FormField.vue';
  import DomainDetail from 'components/domain/DomainDetail.vue';

  // mock domain detail ID
  const domainId = 'TEST';

  const { t } = useTranslation();
  const viewMode = ref<DomainDetailViewMode>('default');
  const { data, isLoading, isError } = useGetDomainDetail(domainId);

  const toggleVerboseView = (): void => {
    const mode = getDomainDetailViewMode();
    const params = new URLSearchParams(location.search);

    if ('verbose' === mode) {
      viewMode.value = 'default';
      params.delete(viewModeParam);
    } else {
      viewMode.value = 'verbose';
      params.append(viewModeParam, 'verbose');
    }
    const query = params.toString();
    router.push(query ? `?${params.toString()}` : '').catch(Logger.error);
  };

  const domainTitle = computed(() => data.value?.fqdn ?? '');

  onMounted(() => {
    viewMode.value = getDomainDetailViewMode();
  });
</script>

<template>
  <Page :title="domainTitle">
    <Loader v-if="isLoading" />
    <ErrorBox v-else-if="isError || !data" :text="t('error.fetch')" />

    <Grid v-else direction="vertical">
      <Heading tag="h2" size="larger">{{ data.fqdn }}</Heading>

      <FormField :label="t('domainDetail.verboseView')" for="verbose-view">
        <Switch
          id="verbose-view"
          :on="'verbose' === viewMode"
          @change="toggleVerboseView"
        />
      </FormField>

      <DomainDetail :data="data" :verbose="'verbose' === viewMode" />
    </Grid>
  </Page>
</template>

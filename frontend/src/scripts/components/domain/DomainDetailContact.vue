<script setup lang="ts">
  import { useTranslation } from 'i18next-vue';
  import { ContactData } from '@project/api-types';

  import { paths } from 'modules/paths';
  import Link from 'components/common/Link.vue';
  import DataBox from 'components/common/data-box/DataBox.vue';
  import DataBoxItem from 'components/common/data-box/DataBoxItem.vue';
  import DataBoxGroup from 'components/common/data-box/DataBoxGroup.vue';

  const { t } = useTranslation();

  const props = defineProps<{
    readonly label: string;
    readonly data: ContactData;
  }>();
</script>

<template>
  <DataBox :label="props.label">
    <DataBoxGroup>
      <DataBoxItem :label="t('domainDetail.contact.handle')" publish="none">
        <Link :href="paths.CONTACT(props.data.handle)">
          {{ props.data.handle }}
        </Link>
      </DataBoxItem>

      <DataBoxItem
        :label="t('domainDetail.contact.organization')"
        :publish="props.data.publish.organization ? 'show' : 'hide'"
      >
        {{ props.data.organization }}
      </DataBoxItem>

      <DataBoxItem
        :label="t('domainDetail.contact.name')"
        :publish="props.data.publish.name ? 'show' : 'hide'"
      >
        {{ props.data.name }}
      </DataBoxItem>
    </DataBoxGroup>
  </DataBox>
</template>

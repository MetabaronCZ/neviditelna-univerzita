<script setup lang="ts">
  import { computed } from 'vue';
  import { useTranslation } from 'i18next-vue';
  import { DomainDetailData } from '@project/api-types';

  import { paths } from 'modules/paths';
  import { formatDate } from 'modules/domain';
  import Link from 'components/common/Link.vue';
  import DataBox from 'components/common/data-box/DataBox.vue';
  import DataBoxItem from 'components/common/data-box/DataBoxItem.vue';
  import DataBoxGroup from 'components/common/data-box/DataBoxGroup.vue';

  const { t } = useTranslation();

  const props = defineProps<{
    readonly data: DomainDetailData['events'];
  }>();

  type EventType = keyof DomainDetailData['events'];

  interface EventsData {
    readonly id: EventType;
    readonly data?: {
      readonly date: string;
      readonly handle: string;
      readonly url: string;
    } | null;
  }
  const eventOrder: EventType[] = [
    'registered',
    'updated',
    'transferred',
    'unregistered',
  ];

  const eventsData = computed(() => {
    const events: EventsData[] = [];

    for (const key of eventOrder) {
      const event = props.data[key];
      events.push({
        id: key,
        data: event
          ? {
              date: formatDate(event.timestamp),
              handle: event.registrar_handle,
              url: paths.REGISTRAR(event.registrar_handle),
            }
          : null,
      });
    }
    return events;
  });
</script>

<template>
  <DataBox :label="t('domainDetail.sections.events')">
    <DataBoxGroup>
      <DataBoxItem
        v-for="item in eventsData"
        :key="item.id"
        :label="t(`domainDetail.events.${item.id}`)"
      >
        {{ item.data ? item.data.date : '-' }}
      </DataBoxItem>
    </DataBoxGroup>

    <DataBoxGroup>
      <DataBoxItem
        v-for="item in eventsData"
        :key="item.id"
        :label="item.data ? t('domainDetail.events.registrar') : ''"
      >
        <template v-if="!item.data">&nbsp;</template>

        <Link v-else :href="item.data.url">
          {{ item.data.handle }}
        </Link>
      </DataBoxItem>
    </DataBoxGroup>
  </DataBox>
</template>

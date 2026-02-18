<script setup lang="ts">
  import { computed } from 'vue';
  import { useTranslation } from 'i18next-vue';
  import {
    DomainDetailData,
    StateFlag as StateFlagData,
  } from '@project/api-types';

  import StateFlag from 'components/domain/StateFlag.vue';
  import DataBox from 'components/common/data-box/DataBox.vue';
  import DataBoxGroup from 'components/common/data-box/DataBoxGroup.vue';

  const { t } = useTranslation();

  const props = defineProps<{
    readonly data: DomainDetailData['state_flags'];
    readonly verbose?: boolean;
  }>();

  // split state flags in groups when their count over limit
  const stateFlagGroups = computed(() => {
    const maxStateFlagGroupSize = 10;

    const stateFlags = props.data.flags.filter((item: StateFlagData) => {
      return props.verbose || item.active;
    });

    const stateFlagGroupCount =
      stateFlags.length > maxStateFlagGroupSize ? 3 : 1;

    const stateFlagGroupSize = Math.ceil(
      stateFlags.length / stateFlagGroupCount,
    );

    return Array(stateFlagGroupCount)
      .fill(0)
      .map((_, i) => i * stateFlagGroupSize)
      .map((from) => stateFlags.slice(from, from + stateFlagGroupSize));
  });
</script>

<template>
  <DataBox :label="t('domainDetail.sections.flags')">
    <DataBoxGroup v-for="(group, g) in stateFlagGroups" :key="g">
      <StateFlag
        v-for="(item, i) in group"
        :key="i"
        :title="item.description"
        :active="item.active"
      />
    </DataBoxGroup>
  </DataBox>
</template>

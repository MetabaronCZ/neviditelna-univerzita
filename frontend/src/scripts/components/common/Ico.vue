<script setup lang="ts">
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
  import { IcoProps, icos, icoSizes } from 'components/common/ico-data';
  const props = defineProps<IcoProps>();
</script>

<template>
  <FontAwesomeIcon
    :icon="icos[props.ico]"
    :size="icoSizes[props.size ?? 'default']"
    :spin="props.spin"
  />
</template>

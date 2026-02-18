<script setup lang="ts">
  import Ico from 'components/common/Ico.vue';
  import { IcoProps } from 'components/common/ico-data';
  import ButtonRaw from 'components/buttons/ButtonRaw.vue';
  import { ButtonRawProps } from 'components/buttons/button-raw-data';
  const props = defineProps<ButtonRawProps & IcoProps>();
</script>

<template>
  <ButtonRaw
    :class="{
      IcoButton: true,
      'IcoButton--small': 'small' === props.size,
      'IcoButton--large': 'large' === props.size,
    }"
    :type="props.type"
    :title="props.title"
    :disabled="props.disabled"
    @click="props.onClick"
  >
    <Ico :ico="props.ico" :size="props.size" />
  </ButtonRaw>
</template>

<style scoped lang="scss">
  @use 'styles/variables' as v;

  .IcoButton {
    width: v.toVU(2.5);
    height: v.toVU(2.5);
    color: inherit;

    &:focus {
      outline: v.$outline-default;
      outline-color: inherit;
    }

    &.IcoButton--small {
      width: v.toVU(2);
      height: v.toVU(2);
    }
    &.IcoButton--large {
      width: v.toVU(3);
      height: v.toVU(3);
    }
  }
</style>

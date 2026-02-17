<script setup lang="ts">
  import { ButtonRawProps } from 'components/buttons/button-raw-data';

  const props = defineProps<ButtonRawProps>();

  const onClick = (e: MouseEvent): void => {
    if (props.onClick) {
      e.preventDefault();
      props.onClick();
    }
  };
</script>

<template>
  <button
    class="ButtonRaw"
    :type="$props.type ?? 'button'"
    :title="$props.title"
    :disabled="$props.disabled"
    @click="onClick"
  >
    <slot />
  </button>
</template>

<style scoped lang="scss">
  .ButtonRaw {
    display: block;
    border: none;
    background: transparent;
    outline: none;
    cursor: pointer;

    &:disabled {
      cursor: not-allowed;
    }
  }
</style>

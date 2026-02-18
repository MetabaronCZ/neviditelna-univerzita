<script setup lang="ts">
  import { ButtonHTMLAttributes } from 'vue';
  import ButtonRaw from 'components/buttons/ButtonRaw.vue';

  const props = defineProps<{
    readonly text: string;
    readonly type?: ButtonHTMLAttributes['type'];
    readonly disabled?: boolean;
    readonly onClick?: () => void;
  }>();
</script>

<template>
  <ButtonRaw
    class="Button"
    :type="props.type"
    :disabled="props.disabled"
    @click="onClick"
  >
    {{ props.text }}
  </ButtonRaw>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;

  .Button {
    padding: 0 v.toVU(3);
    height: v.toVU(4);
    line-height: 1;
    color: color.$surface;
    background: color.$secondary;
    text-transform: uppercase;
    box-shadow: v.$shadow-default;
    border-radius: v.$radius-default;

    &:disabled {
      background-color: color.$disabled;
    }
  }
</style>

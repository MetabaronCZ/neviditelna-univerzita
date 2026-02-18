<script setup lang="ts">
  const props = defineProps<{
    readonly text: string;
  }>();
</script>

<template>
  <div class="ErrorBox">
    {{ props.text }}
  </div>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .ErrorBox {
    @include text.base;
    padding: v.toVU(1) v.toVU(2);
    color: color.$error;
    border: v.$border-default;
    border-color: color.$error;
    border-radius: v.$radius-default;
    background: color.addAlpha(color.$error, 0.1);
  }
</style>

<script setup lang="ts">
  const props = defineProps<{
    readonly label: string;
    readonly for: string;
  }>();
</script>

<template>
  <label class="Label" :for="props.for">{{ props.label }}</label>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .Label {
    @include text.base;
    display: flex;
    flex-direction: row;
    gap: v.toVU(0.5);
    color: color.$grey-dark;
  }
</style>

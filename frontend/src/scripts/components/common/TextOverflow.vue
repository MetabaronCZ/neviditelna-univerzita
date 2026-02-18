<script setup lang="ts">
  const props = defineProps<{
    readonly title?: string;
  }>();
</script>

<template>
  <div class="TextOverflow" :title="props.title">
    <slot />
  </div>
</template>

<style scoped lang="scss">
  .TextOverflow {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>

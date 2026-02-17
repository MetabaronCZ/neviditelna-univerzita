<script setup lang="ts">
  import Ico from 'components/common/Ico.vue';
</script>

<template>
  <div class="Loader">
    <Ico ico="spinner" size="larger" spin />
  </div>
</template>

<style scoped lang="scss">
  @use 'styles/color';

  .Loader {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    color: color.$base;
  }
</style>

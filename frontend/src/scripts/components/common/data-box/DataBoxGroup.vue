<script setup lang="ts">
  import Grid from 'components/common/Grid.vue';
</script>

<template>
  <Grid :gap="0.5" :flex="1" direction="vertical">
    <slot />
  </Grid>
</template>

<script setup lang="ts">
  import Grid from 'components/common/Grid.vue';
  import Label from 'components/forms/Label.vue';

  const props = defineProps<{
    readonly label: string;
    readonly for: string;
  }>();
</script>

<template>
  <Grid align-items="center">
    <slot />
    <Label :label="props.label" :for="props.for" />
  </Grid>
</template>

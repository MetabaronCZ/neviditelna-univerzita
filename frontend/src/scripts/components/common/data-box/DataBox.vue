<script setup lang="ts">
  import Box from 'components/common/Box.vue';
  import Grid from 'components/common/Grid.vue';

  const props = defineProps<{
    readonly label?: string;
  }>();
</script>

<template>
  <Box class="DataBox">
    <div v-if="props.label" class="DataBox-header">{{ props.label }}:</div>

    <Grid
      class="DataBox-body"
      direction="vertical"
      :gap="0.5"
      lg-direction="horizontal"
      :lg-gap="2"
    >
      <slot />
    </Grid>
  </Box>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .DataBox {
    &-header {
      @include text.base;
      padding: v.toVU(1) v.toVU(2);
      font-weight: 700;
      background: color.$grey-light;
      border-bottom: v.$border-grey;
      border-radius: v.$radius-default;
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    &-body {
      padding: v.toVU(1.5) v.toVU(2);
    }
  }
</style>

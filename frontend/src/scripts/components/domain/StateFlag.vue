<script setup lang="ts">
  import Ico from 'components/common/Ico.vue';
  import Grid from 'components/common/Grid.vue';

  const props = defineProps<{
    readonly title: string;
    readonly active?: boolean;
  }>();
</script>

<template>
  <Grid
    :class="{
      StateFlag: true,
      'is-active': props.active,
    }"
    :gap="1"
  >
    <div class="StateFlag-ico">
      <Ico :ico="props.active ? 'success' : 'cross'" />
    </div>

    <div class="StateFlag-title">
      {{ props.title }}
    </div>
  </Grid>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .StateFlag {
    color: color.$error;

    &-ico {
      padding-top: v.toVU(0.5);
    }

    &-title {
      @include text.base;
      color: inherit;
    }

    &.is-active {
      color: color.$success;
    }
  }
</style>

<script setup lang="ts">
  import Ico from 'components/common/Ico.vue';
  import Grid from 'components/common/Grid.vue';

  type PublishState = 'none' | 'show' | 'hide';

  const props = defineProps<{
    readonly label: string;
    readonly publish?: PublishState;
  }>();
</script>

<template>
  <Grid
    :class="{
      DataBoxItem: true,
      'with-publish': 'show' === props.publish,
    }"
    align-items="center"
  >
    <div v-if="'undefined' !== typeof props.publish" class="DataBoxItem-ico">
      <Ico
        v-if="'none' !== props.publish"
        :ico="'show' === props.publish ? 'eye' : 'eyeSlash'"
      />
    </div>

    <div v-if="props.label" class="DataBoxItem-title">{{ props.label }}:</div>

    <div class="DataBoxItem-value">
      <slot />
    </div>
  </Grid>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .DataBoxItem {
    @include text.base;

    &-ico {
      width: v.toVU(2);
      color: color.$error;
    }

    &-title {
      width: 100%;
      max-width: v.toVU(15);
      font-weight: 700;
    }

    &-value {
      flex: 1;
      min-width: 0; // fix overflown content
    }

    &.with-publish {
      .DataBoxItem-ico {
        color: color.$success;
      }
    }
  }
</style>

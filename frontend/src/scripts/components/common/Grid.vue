<script setup lang="ts">
  import { getGridClasses, GridProps } from 'components/common/grid-data';
  const props = defineProps<GridProps>();
  const gridClasses = getGridClasses(props);
</script>

<template>
  <div :class="gridClasses" :style="{ alignItems: props.alignItems }">
    <slot />
  </div>
</template>

<style scoped lang="scss">
  @use 'sass:math';
  @use 'styles/variables' as v;

  .Grid {
    display: flex;

    &.Grid--horizontal {
      flex-direction: row;
    }

    &.Grid--vertical {
      flex-direction: column;
    }

    @for $i from 0 through 10 {
      &.Grid--gap-#{$i}_2 {
        gap: v.toVU(math.div($i, 2));
      }
    }

    @for $i from 0 through 5 {
      &.Grid--flex-#{$i} {
        flex: $i;
      }
    }

    @each $key, $breakpoint in v.$breakpoints {
      @media #{$breakpoint} {
        &.Grid--horizontal-#{$key} {
          flex-direction: row;
        }

        &.Grid--vertical-#{$key} {
          flex-direction: column;
        }

        @for $i from 0 through 10 {
          &.Grid--gap-#{$i}_2-#{$key} {
            gap: v.toVU(math.div($i, 2));
          }
        }

        @for $i from 0 through 5 {
          &.Grid--flex-#{$i}-#{$key} {
            flex: $i;
          }
        }
      }
    }
  }
</style>

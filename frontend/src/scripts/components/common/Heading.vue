<script setup lang="ts">
  const props = defineProps<{
    readonly tag?: 'h1' | 'h2' | 'h3' | 'h4';
    readonly size?: 'default' | 'large' | 'larger';
  }>();

  const headingClass = {
    Heading: true,
    'Heading--large': 'large' === props.size,
    'Heading--larger': 'larger' === props.size,
  };
</script>

<template>
  <h1 v-if="'h1' === props.tag" :class="headingClass"><slot /></h1>
  <h2 v-if="'h2' === props.tag" :class="headingClass"><slot /></h2>
  <h3 v-if="'h3' === props.tag" :class="headingClass"><slot /></h3>
  <h4 v-if="'h4' === props.tag" :class="headingClass"><slot /></h4>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .Heading {
    @include text.base;

    &.Heading--large {
      @include text.large;
    }

    &.Heading--larger {
      @include text.larger;
    }
  }
</style>

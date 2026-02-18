<script setup lang="ts">
  const props = defineProps<{
    readonly href: string;
    readonly external?: boolean;
  }>();
</script>

<template>
  <a class="Link" :href="props.href" :target="props.external ? '_blank' : ''">
    <slot />
  </a>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;

  .Link {
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    color: color.$secondary;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }

    &:focus {
      outline: v.$outline-default;
      outline-color: inherit;
    }
  }
</style>

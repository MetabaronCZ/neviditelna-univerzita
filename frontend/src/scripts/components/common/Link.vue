<script setup lang="ts">
  defineProps<{
    readonly href: string;
    readonly external?: boolean;
  }>();
</script>

<template>
  <a class="Link" :href="href" :target="external ? '_blank' : ''">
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
    text-decoration: underline;

    &:hover {
      text-decoration: none;
    }

    &:focus {
      outline: v.$outline-default;
      outline-color: inherit;
    }
  }
</style>

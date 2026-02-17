<script setup lang="ts">
  import { context } from 'store';
  import { RouterView } from 'vue-router';

  // mock logged user
  context.user = { name: 'Jan Musílek', role: 'admin' };
</script>

<template>
  <RouterView />
</template>

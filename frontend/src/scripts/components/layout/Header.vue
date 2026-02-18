<script setup lang="ts">
  import { useTranslation } from 'i18next-vue';

  import { paths } from 'modules/paths';
  import Link from 'components/common/Link.vue';
  import UserData from 'components/layout/UserData.vue';
  import IcoButton from 'components/buttons/IcoButton.vue';

  const { t } = useTranslation();

  const props = defineProps<{
    readonly onMenuToggle: () => void;
  }>();
</script>

<template>
  <header class="Header">
    <div class="Header-handle">
      <IcoButton
        ico="bars"
        :title="t('menuMain.toggle')"
        size="large"
        @click="props.onMenuToggle"
      />
    </div>

    <h1 class="Header-logo">
      <Link class="Header-logo-link" :href="paths.HOME">
        {{ t('app.name') }}
      </Link>
    </h1>

    <div class="Header-filler" />

    <div class="Header-user">
      <UserData />
    </div>
  </header>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .Header {
    position: sticky;
    top: 0;
    z-index: v.$z-index-header;
    display: flex;
    flex-direction: row;
    gap: v.toVU(4);
    height: v.toVU(8);
    padding: 0 v.toVU(5) 0 v.toVU(3);
    align-items: center;
    background: color.$secondary;
    box-shadow: v.$shadow-large;

    &-handle {
      color: color.$surface;
    }

    &-logo {
      &-link {
        @include text.larger;
        display: block;
        color: color.$surface;
        font-weight: 400;

        &:hover {
          text-decoration: none;
        }
      }
    }

    &-filler {
      flex: 1;
    }

    &-user {
      /* */
    }
  }
</style>

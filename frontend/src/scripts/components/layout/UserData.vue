<script setup lang="ts">
  import { useTranslation } from 'i18next-vue';
  import { ref, onMounted, onUnmounted, useTemplateRef } from 'vue';

  import { context } from 'store';
  import { paths } from 'modules/paths';
  import Ico from 'components/common/Ico.vue';
  import Link from 'components/common/Link.vue';
  import UserMenu from 'components/menu/UserMenu.vue';
  import Paragraph from 'components/common/Paragraph.vue';
  import ButtonRaw from 'components/buttons/ButtonRaw.vue';

  const { user } = context;
  const { t } = useTranslation();

  const menuOpened = ref(false);
  const containerElement =
    useTemplateRef<InstanceType<typeof UserMenu>>('user-menu');

  const toggleMenu = (): void => {
    menuOpened.value = !menuOpened.value;
  };

  // close menu on ESC key press
  const onKeyUp = (e: KeyboardEvent): void => {
    if ('Escape' === e.key) {
      menuOpened.value = false;
    }
  };

  // close menu when focus lost
  const onFocusOut = (e: FocusEvent): void => {
    const focusedTarget = e.relatedTarget as Node | null;
    const container = containerElement.value?.$el;

    if (!!focusedTarget && !container?.contains(focusedTarget)) {
      menuOpened.value = false;
    }
  };

  // close menu on out-of-menu click
  const onMouseUp = (e: MouseEvent): void => {
    const target = e.target as Node | null;
    const container = containerElement.value?.$el;

    if (!container?.contains(target)) {
      menuOpened.value = false;
    }
  };

  onMounted(() => {
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('focusout', onFocusOut);
  });

  onUnmounted(() => {
    document.removeEventListener('keyup', onKeyUp);
    document.removeEventListener('mouseup', onMouseUp);
    document.removeEventListener('focusout', onFocusOut);
  });
</script>

<template>
  <div class="UserData">
    <Paragraph v-if="!user">
      <Link class="UserData-login" :href="paths.LOGIN">{{
        t('user.login')
      }}</Link>
    </Paragraph>

    <template v-else>
      <ButtonRaw class="UserData-handle" @click="toggleMenu">
        <Ico ico="user" size="larger" />
        {{ user ? user.name : '-' }}
      </ButtonRaw>

      <UserMenu v-if="menuOpened" ref="user-menu" :user="user" />
    </template>
  </div>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .UserData {
    position: relative;

    &-login {
      color: color.$surface;
    }

    &-handle {
      @include text.base;
      display: flex;
      flex-direction: row;
      gap: v.toVU(2);
      align-items: center;
      font-weight: 700;
      color: color.$surface;
      text-transform: uppercase;

      &:focus {
        outline: v.$outline-default;
        outline-color: inherit;
      }
    }
  }
</style>

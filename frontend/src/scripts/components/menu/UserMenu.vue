<script setup lang="ts">
  import { useTranslation } from 'i18next-vue';
  import { UserData } from '@project/api-types';

  import { paths } from 'modules/paths';
  import { router } from 'modules/router';
  import { Logger } from 'modules/logger';

  import Box from 'components/common/Box.vue';
  import Ico from 'components/common/Ico.vue';
  import ButtonRaw from 'components/buttons/ButtonRaw.vue';

  const { t } = useTranslation();

  const props = defineProps<{
    readonly user: UserData;
  }>();

  const logout = (): void => {
    // logout logic
    // ...

    // goto login page
    router.push(paths.LOGIN).catch(Logger.error);
  };
</script>

<template>
  <Box class="UserMenu">
    <div class="UserMenu-header">
      <Ico class="UserMenu-header-ico" ico="user" size="largest" />

      <div>
        <div class="UserMenu-header-name">{{ props.user.name }}</div>

        <div class="UserMenu-header-role">
          {{ t(`user.role.${props.user.role}`) }}
        </div>
      </div>
    </div>

    <nav>
      <ul class="UserMenu-list">
        <li class="UserMenu-list-item">
          <ButtonRaw class="UserMenu-list-button" @click="logout">
            <Ico ico="logout" size="large" />
            {{ t('user.logout') }}
          </ButtonRaw>
        </li>
      </ul>
    </nav>
  </Box>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .UserMenu {
    position: absolute;
    top: calc(100% + v.toVU(1));
    right: 0;
    width: v.toVU(45);
    z-index: v.$z-index-dropdown;
    box-shadow: v.$shadow-large;

    &-header {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: v.toVU(2);
      padding: v.toVU(2) v.toVU(2.5);
      border-bottom: v.$border-grey;

      &-ico {
        color: color.$grey-dark;
      }

      &-name {
        @include text.large;
      }

      &-role {
        @include text.base;
        color: color.$grey-dark;
      }
    }

    &-list {
      list-style-type: none;
      display: flex;
      flex-direction: column;
      gap: v.toVU(0.5);
      padding: v.toVU(1) 0;

      &-item {
        /* */
      }

      &-button {
        @include text.base;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: v.toVU(3);
        width: 100%;
        padding: v.toVU(2) v.toVU(4);

        &:focus {
          outline: v.$outline-default;
        }
      }
    }
  }
</style>

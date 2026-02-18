<script setup lang="ts">
  import { useTranslation } from 'i18next-vue';

  import { paths } from 'modules/paths';
  import Ico from 'components/common/Ico.vue';
  import { IcoId } from 'components/common/ico-data';

  const { t } = useTranslation();

  interface MenuItem {
    readonly id: string;
    readonly ico: IcoId;
    readonly title: string;
    readonly url: string;
  }
  const menuItems: MenuItem[] = [
    {
      id: 'REGISTERS',
      ico: 'globe',
      title: t('menuMain.applications.registers'),
      url: paths.REGISTERS,
    },
  ];

  // mock active menu item
  const activeItem = 'REGISTERS';
</script>

<template>
  <div class="MainMenu">
    <div class="MainMenu-header">
      {{ t('menuMain.applications.title') }}
    </div>

    <nav>
      <ul class="MainMenu-list">
        <li
          class="MainMenu-list-item"
          v-for="{ id, title, url } in menuItems"
          :key="id"
        >
          <a
            :class="{
              'MainMenu-link': true,
              'is-active': activeItem === id,
            }"
            :href="url"
          >
            <Ico class="MainMenu-link-ico" ico="globe" size="largest" />
            <span class="MainMenu-link-text"> {{ title }}</span>
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;
  @use 'styles/typography' as text;

  .MainMenu {
    flex: 1;
    border-right: v.$border-grey;
    background: color.$surface;

    &-header {
      @include text.small;
      display: none;
      padding: v.toVU(2) v.toVU(2.5);
      color: color.$grey-dark;
      font-weight: 700;
      text-transform: uppercase;
    }

    &-list {
      list-style-type: none;

      &-item {
        /* */
      }
    }

    &-link {
      @include text.small;
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: v.toVU(2);
      padding: 0 v.toVU(1.5);
      height: v.toVU(5);
      font-weight: 700;
      text-decoration: none;

      &-ico {
        color: color.addAlpha(color.$base, 0.6);
      }

      &-text {
        display: none;
      }

      &:focus {
        outline: v.$outline-default;
      }

      &.is-active {
        background: color.$active;
      }
    }

    @media #{v.$breakpoint-md} {
      width: v.$main-menu-width;

      &-header {
        display: block;
      }

      &-link {
        padding-left: v.toVU(2.5);
        padding-right: v.toVU(2.5);

        &-text {
          display: block;
        }
      }
    }
  }
</style>

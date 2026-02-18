<script setup lang="ts">
  import Ico from 'components/common/Ico.vue';
  import ButtonRaw from 'components/buttons/ButtonRaw.vue';

  const props = defineProps<{
    readonly id?: string;
    readonly on?: boolean;
    readonly disabled?: boolean;
    readonly onChange: (isOn: boolean) => void;
  }>();

  const toggle = (): void => {
    if (!props.disabled) {
      props.onChange(!props.on);
    }
  };
</script>

<template>
  <ButtonRaw
    :id="props.id"
    :class="{
      Switch: true,
      'is-on': props.on,
    }"
    :disabled="props.disabled"
    @click="toggle"
  >
    <span class="Switch-value">
      <ico
        :ico="props.on ? 'success' : 'cross'"
        :color="props.on ? (props.disabled ? 'disabled' : 'base') : 'surface'"
        size="small"
      />
    </span>
  </ButtonRaw>
</template>

<style scoped lang="scss">
  @use 'styles/color';
  @use 'styles/variables' as v;

  .Switch {
    $switchSize: v.toVU(2.5);

    position: relative;
    width: calc(2 * $switchSize);
    height: $switchSize;
    border-radius: calc($switchSize / 2);
    border: v.$border-default;
    border-color: inherit;
    color: color.$secondary;
    background: color.$surface;
    transition: background-color 200ms;

    &-value {
      position: absolute;
      top: -1px;
      left: -2px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      width: $switchSize;
      height: $switchSize;
      color: color.$surface;
      border-radius: 100%;
      border: v.$border-default;
      border-color: color.$secondary;
      background: color.$secondary;
      transition:
        left 200ms,
        background-color 200ms;
    }

    &:hover:not(:disabled) {
      background-color: color.$hover;
    }

    &:focus {
      outline: v.$outline-secondary;
    }

    &:disabled {
      border-color: color.$disabled;

      .Switch-value {
        border-color: color.$disabled;
        background: color.$disabled;
      }
    }

    &.is-on {
      background: color.$secondary;

      .Switch-value {
        left: calc(100% - $switchSize + 2px);
        color: color.$secondary;
        background: color.$surface;
      }

      &:hover:not(:disabled) {
        background-color: color.$surface;
      }

      &:disabled {
        background: color.$disabled;

        .Switch-value {
          color: color.$disabled;
        }
      }
    }
  }
</style>

<template>
  <div class="input-email">
    <input
      type="email"
      name="email"
      autocomplete="email"
      placeholder="E-mail"
      aria-label="E-mail" />
    <button type="button" aria-label="Submit email">
      <img
        class="input-email__icon"
        :src="ArrowRightIcon"
        alt=""
        aria-hidden="true" />
    </button>
  </div>
</template>

<script lang="ts" setup>
import ArrowRightIcon from "~/assets/icon/arrow-right.svg";
</script>

<style lang="scss" scoped>
.input-email {
  display: flex;
  align-items: center;
  justify-content: space-between;
  align-self: stretch;
  height: pxToRem(48);
  min-height: pxToRem(48);
  padding: pxToRem(14) pxToRem(20);
  border-radius: pxToRem(12);
  background: color(grey-300);
  border: pxToRem(1) solid color(grey-800);
  font-size: pxToRem(14);

  input {
    flex: 1;
    min-width: 0;
    border: none;
    background: transparent;
    outline: none;
    font-size: inherit;
    color: color(grey-800);

    &::placeholder {
      color: color(grey-800);
      opacity: 0.7;
    }
  }

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: transparent;
    padding: 0;
    width: pxToRem(32);
    height: pxToRem(32);
    color: color(grey-900);
    cursor: pointer;
    flex-shrink: 0;
    color: color(grey-800);

    &:focus-visible {
      outline: pxToRem(2) solid color(grey-800);
      outline-offset: pxToRem(2);
      border-radius: 999px;
    }
  }

  &__icon {
    width: pxToRem(16);
    height: pxToRem(10);
    display: block;
    transition: transform 0.2s ease;
  }

  &:focus-within &__icon {
    transform: translateX(pxToRem(4));
  }
}
</style>

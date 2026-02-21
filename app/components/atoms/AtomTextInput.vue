<template>
  <div class="atom-text-input">
    <label v-if="label" class="label" :for="inputId">
      {{ label }}
    </label>

    <textarea
      v-if="textarea"
      :id="inputId"
      :name="name"
      :rows="rows"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :required="required"
      :aria-label="fieldAriaLabel"
      :value="modelValue"
      @input="onInput" />

    <input
      v-else
      :id="inputId"
      :name="name"
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :required="required"
      :aria-label="fieldAriaLabel"
      :value="modelValue"
      @input="onInput"
      @focus="onDateFocus" />
  </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type { AtomTextInputEmits, AtomTextInputProps } from "~/types/atoms";

const props = withDefaults(defineProps<AtomTextInputProps>(), {
  modelValue: "",
  type: "text",
  placeholder: "",
  rows: 5,
  textarea: false,
});

const emit = defineEmits<AtomTextInputEmits>();

const sanitizeIdPart = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const inputId = computed(() => {
  if (props.id) {
    return props.id;
  }

  if (props.name) {
    return `field-${sanitizeIdPart(props.name)}`;
  }

  if (props.label) {
    return `field-${sanitizeIdPart(props.label)}`;
  }

  return "field-input";
});

const fieldAriaLabel = computed(
  () => props.ariaLabel ?? props.label ?? props.name ?? "Input field",
);

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement;
  emit("update:modelValue", target.value);
};

const openNativeDatePicker = (input: HTMLInputElement) => {
  if (props.type !== "date") {
    return;
  }

  const dateInput = input as HTMLInputElement & { showPicker?: () => void };

  if (typeof dateInput.showPicker !== "function") {
    return;
  }

  try {
    dateInput.showPicker();
  } catch {
    // Ignore unsupported or restricted contexts and keep native behavior.
  }
};

const onDateFocus = (event: FocusEvent) => {
  openNativeDatePicker(event.currentTarget as HTMLInputElement);
};
</script>

<style lang="scss" scoped>
.atom-text-input {
  display: grid;
  gap: space(8);
  width: 100%;
  min-width: 0;

  .label {
    font-size: pxToRem(14);
    color: color(grey-900);
    font-weight: $font-weight-medium;
  }

  input,
  textarea {
    width: 100%;
    min-width: 0;
    border: none;
    border-radius: space(4);
    background: color(grey-200);
    padding: space(12) space(16);
    color: color(grey-900);
    font-size: pxToRem(14);
    font-family: inherit;
    transition:
      box-shadow 0.2s ease,
      background-color 0.2s ease;

    &::placeholder {
      color: color(grey-500);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 pxToRem(2) rgba(21, 0, 255, 0.22);
      background: color(grey-200);
    }
  }

  input {
    min-height: pxToRem(44);
  }

  @supports (-webkit-touch-callout: none) {
    input[type="date"] {
      -webkit-appearance: none;
      appearance: none;
    }
  }

  textarea {
    min-height: pxToRem(110);
    resize: vertical;
  }
}
</style>

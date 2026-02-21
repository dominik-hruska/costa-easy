<template>
  <Teleport to="body">
    <Transition name="atom-modal">
      <div
        v-if="modelValue"
        class="atom-modal"
        role="dialog"
        aria-modal="true"
        @click.self="onBackdropClick">
        <div class="panel">
          <button
            class="close"
            type="button"
            aria-label="Close dialog"
            @click="close">
            <AtomIcon class="close-icon" :svg="CloseIcon" />
          </button>

          <div class="content">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, watch } from "vue";
import CloseIcon from "~/assets/icon/close.svg?raw";
import AtomIcon from "~/components/atoms/AtomIcon.vue";
import type { AtomModalEmits, AtomModalProps } from "~/types/atoms";

const props = withDefaults(defineProps<AtomModalProps>(), {
  closeOnBackdrop: true,
  closeOnEscape: true,
});

const emit = defineEmits<AtomModalEmits>();

const close = () => {
  emit("update:modelValue", false);
};

const onBackdropClick = () => {
  if (!props.closeOnBackdrop) {
    return;
  }

  close();
};

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key !== "Escape" || !props.closeOnEscape || !props.modelValue) {
    return;
  }

  close();
};

watch(
  () => props.modelValue,
  (isOpen) => {
    if (!import.meta.client) {
      return;
    }

    document.body.style.overflow = isOpen ? "hidden" : "";
  },
  { immediate: true },
);

if (import.meta.client) {
  window.addEventListener("keydown", onKeyDown);
}

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener("keydown", onKeyDown);
    document.body.style.overflow = "";
  }
});
</script>

<style lang="scss" scoped>
.atom-modal {
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(4, 10, 21, 0.48);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-top: space(64);

  .panel {
    position: relative;
    width: 100%;
    max-height: 100%;
    overflow: auto;
    background: color(grey-100);
    border-radius: space(24) space(24) 0 0;
  }

  .close {
    position: absolute;
    top: space(16);
    right: space(16);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    background: transparent;
    color: color(grey-900);
    line-height: 1;
    padding: space(4);
    cursor: pointer;

    .close-icon {
      --icon-size: #{space(24)};
    }
  }

  .content {
    padding: space(24);
  }
}

.atom-modal-enter-active,
.atom-modal-leave-active {
  transition: background-color 0.26s ease;

  .panel {
    transition:
      transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.24s ease;
  }
}

.atom-modal-enter-from,
.atom-modal-leave-to {
  background: rgba(4, 10, 21, 0);

  .panel {
    transform: translateY(100%);
    opacity: 0.94;
  }
}

@include media-up(lg) {
  .atom-modal {
    align-items: center;
    padding: space(24);

    .panel {
      max-width: pxToRem(760);
      border-radius: space(24);
    }
  }

  .atom-modal-enter-from,
  .atom-modal-leave-to {
    .panel {
      transform: translateY(pxToRem(24));
    }
  }
}
</style>

<template>
  <section class="detail-contact" :class="{ 'is-modal': inModal }">
    <div class="mb-48">
      <p class="title mb-8">{{ title }}</p>
      <p class="description">{{ description }}</p>
    </div>

    <form class="form" @submit.prevent="onSubmit">
      <AtomTextInput
        v-model="form.fullName"
        name="fullName"
        label="Full name*"
        required />

      <AtomTextInput
        v-model="form.email"
        name="email"
        type="email"
        label="E-mail*"
        required />

      <AtomTextInput
        v-model="form.phone"
        name="phone"
        label="Phone"
        type="tel" />

      <div class="dates">
        <AtomTextInput
          v-model="form.checkIn"
          name="checkIn"
          type="date"
          label="Check in" />
        <AtomTextInput
          v-model="form.checkOut"
          name="checkOut"
          type="date"
          label="Check out" />
      </div>

      <AtomTextInput
        v-model="form.message"
        name="message"
        label="Message"
        textarea />

      <AtomButton type="submit">Send inquiry</AtomButton>
    </form>
  </section>
</template>

<script lang="ts" setup>
import { reactive, toRefs } from "vue";
import AtomButton from "~/components/atoms/AtomButton.vue";
import AtomTextInput from "~/components/atoms/AtomTextInput.vue";
import type {
  DetailContactFormModel,
  DetailContactFormProps,
} from "~/types/detail";

const props = withDefaults(defineProps<DetailContactFormProps>(), {
  inModal: false,
});

const { title, description, inModal } = toRefs(props);

const form = reactive<DetailContactFormModel>({
  fullName: "",
  email: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  message: "",
});

const onSubmit = () => {
  // Placeholder for API integration.
};
</script>

<style lang="scss" scoped>
.detail-contact {
  background: color(grey-100);
  border-radius: space(24);
  padding: space(24);

  .title {
    color: color(grey-900);
    font-weight: $font-weight-semibold;
  }

  .description {
    color: color(grey-600);
    line-height: 1.4;
  }

  .form {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: space(16);

    .dates {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: space(16);
      min-width: 0;

      > * {
        min-width: 0;
      }

      @include media-up(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    :deep(.atom-text-input) {
      min-width: 0;

      .label {
        font-size: pxToRem(14);
        font-weight: $font-weight-semibold;
      }

      input,
      textarea {
        border-radius: space(8);
        background: color(grey-200);
      }
    }

    :deep(.atom-button) {
      width: 100%;
    }
  }

  &.is-modal {
    background: transparent;
    border-radius: 0;
    padding: 0;
  }
}
</style>

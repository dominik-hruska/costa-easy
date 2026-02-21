<template>
  <section class="contact-page">
    <div class="container">
      <h1 class="page-title">
        Get in touch with us. We're here to assist you.
      </h1>

      <div class="contact-form-card">
        <p class="title">Send us a Message</p>
        <p class="description">
          Fill out the form below and we'll get back to you as soon as possible.
        </p>

        <form class="contact-form" @submit.prevent="onSubmit">
          <div class="row">
            <AtomTextInput
              v-model="form.fullName"
              name="fullName"
              label="Full name*"
              autocomplete="name"
              required />
            <AtomTextInput
              v-model="form.email"
              type="email"
              name="email"
              label="E-mail*"
              autocomplete="email"
              required />
            <AtomTextInput
              v-model="form.phone"
              type="tel"
              name="phone"
              label="Phone"
              autocomplete="tel" />
          </div>

          <AtomTextInput
            v-model="form.message"
            name="message"
            label="Message"
            textarea />

          <div class="actions">
            <AtomButton type="submit">Send inquiry</AtomButton>
          </div>
        </form>
      </div>

      <section class="contact-info">
        <p class="eyebrow">Contact Info</p>

        <div class="grid">
          <h2 class="headline">We are always happy to assist you</h2>

          <article v-for="item in contactItems" :key="item.label" class="item">
            <img class="icon" :src="item.icon" alt="" aria-hidden="true" />

            <p class="label">{{ item.label }}</p>
            <AtomLink class="value" :to="item.to">
              {{ item.value }}
            </AtomLink>

            <p class="support-label">Assistance hours:</p>
            <p class="support-value">{{ assistanceHours }}</p>
          </article>
        </div>
      </section>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { reactive } from "vue";
import AtomButton from "~/components/atoms/AtomButton.vue";
import AtomLink from "~/components/atoms/AtomLink.vue";
import AtomTextInput from "~/components/atoms/AtomTextInput.vue";
import EnvelopeIcon from "~/assets/icon/envelope.svg";
import PhoneIcon from "~/assets/icon/phone.svg";

const pageTitle = "Contact Costa Easy | Travel Assistance and Inquiries";
const pageDescription =
  "Send your Costa Rica inquiry to Costa Easy. We help with vacation rentals, activities, and trip planning support.";

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
});

const form = reactive({
  fullName: "",
  email: "",
  phone: "",
  message: "",
});

const assistanceHours = "Monday - Friday 7 am to 8 pm EST";
const contactItems = [
  {
    icon: EnvelopeIcon,
    label: "E-mail address",
    value: "info@costaeasy.com",
    to: "mailto:info@costaeasy.com",
  },
  {
    icon: PhoneIcon,
    label: "Phone number",
    value: "+506 1234 5678",
    to: "tel:+50612345678",
  },
];

const onSubmit = () => {
  // FE-only placeholder, API integration will be added later.
};
</script>

<style lang="scss" scoped>
.contact-page {
  padding-top: calc(space(160) + #{space(24)});
  padding-bottom: space(120);

  .page-title {
    color: color(grey-900);
    max-width: pxToRem(860);
    margin-bottom: space(64);

    @include media-up(lg) {
      margin-bottom: space(96);
    }
  }

  .contact-form-card {
    background: color(white);
    border-radius: space(24);
    padding: space(24);
    margin-bottom: space(64);

    @include media-up(lg) {
      border-radius: pxToRem(28);
      padding: space(24) space(24) space(32);
      margin-bottom: space(96);
    }

    .title {
      margin-bottom: space(8);
      color: color(grey-900);
      font-weight: $font-weight-bold;
    }

    .description {
      margin-bottom: space(24);
      color: color(grey-600);

      @include media-up(lg) {
        margin-bottom: space(32);
      }
    }
  }

  .contact-form {
    .row {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: space(16);
      margin-bottom: space(16);

      @include media-up(lg) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .actions {
      margin-top: space(24);
      max-width: pxToRem(420);
    }
  }

  .contact-info {
    .eyebrow {
      color: color(grey-900);
      font-size: pxToRem(18);
      font-weight: $font-weight-semibold;
      margin-bottom: space(32);
    }

    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: space(48);

      @include media-up(lg) {
        grid-template-columns: minmax(0, 1.2fr) repeat(2, minmax(0, 1fr));
        align-items: start;
        gap: space(48);
      }
    }

    .headline {
      color: color(grey-900);
      max-width: pxToRem(420);
      margin-bottom: 0;
    }

    .item {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: space(8);
      align-content: start;
    }

    .icon {
      width: space(48);
      height: space(48);
      margin-bottom: space(8);
    }

    .label {
      color: color(grey-900);
      font-size: pxToRem(18);
      font-weight: $font-weight-semibold;
    }

    .value {
      color: color(grey-900);
      font-size: clamp(#{pxToRem(28)}, 5vw, #{pxToRem(42)});
      font-weight: $font-weight-semibold;
      text-decoration: none;
      width: fit-content;
      overflow-wrap: anywhere;
      position: relative;

      &::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: pxToRem(-2);
        width: 100%;
        height: pxToRem(2);
        background: currentColor;
        transform: scaleX(0.35);
        transform-origin: left center;
        opacity: 0.72;
        transition:
          transform 0.24s ease,
          opacity 0.24s ease;
      }

      &:hover,
      &:focus-visible {
        &::after {
          transform: scaleX(1);
          opacity: 1;
        }
      }
    }

    .support-label {
      color: color(grey-600);
      font-size: pxToRem(18);
      font-weight: $font-weight-semibold;
      margin-top: space(12);
    }

    .support-value {
      color: color(grey-500);
      font-size: pxToRem(18);
      max-width: pxToRem(320);
    }
  }
}
</style>

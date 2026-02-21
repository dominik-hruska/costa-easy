<template>
  <section class="property-detail-page">
    <DetailHeroSection :photos="property.gallery" />

    <section class="container property-detail-content">
      <div class="content-grid">
        <div class="content-main">
          <DetailInfoProperties :property="property" />
        </div>

        <aside class="content-sidebar">
          <DetailContactForm
            :title="property.inquiryTitle"
            :description="property.inquiryDescription" />
        </aside>
      </div>

      <DetailGoogleMaps
        class="content-map"
        :title="property.locationTitle"
        :description="property.locationDescription"
        :embed-url="property.mapEmbedUrl"
        :map-link="property.mapLink" />
    </section>

    <WhatsAppContact />

    <div class="mobile-inquiry">
      <div class="price">
        <p class="amount">{{ property.price }}</p>
        <p class="unit">{{ property.priceUnit }}</p>
      </div>

      <AtomButton type="button" @click="openInquiryModal"
        >Send Inquiry</AtomButton
      >
    </div>

    <AtomModal v-model="isInquiryModalOpen">
      <DetailContactForm
        in-modal
        :title="property.inquiryTitle"
        :description="property.inquiryDescription" />
    </AtomModal>
  </section>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import AtomButton from "~/components/atoms/AtomButton.vue";
import AtomModal from "~/components/atoms/AtomModal.vue";
import DetailContactForm from "~/components/detail/ContactForm.vue";
import DetailGoogleMaps from "~/components/detail/GoogleMaps.vue";
import DetailHeroSection from "~/components/detail/HeroSection.vue";
import DetailInfoProperties from "~/components/detail/InfoProperties.vue";
import WhatsAppContact from "~/components/WhatsAppContact.vue";
import { getPropertyDetailBySlug } from "~/data/properties";

definePageMeta({
  showGlobalWhatsapp: false,
});

const route = useRoute();
const slug = String(route.params.slug ?? "");
const property = getPropertyDetailBySlug(slug);
const isInquiryModalOpen = ref(false);

if (!property) {
  throw createError({
    statusCode: 404,
    statusMessage: "Property not found",
  });
}

const pageTitle = `${property.title} | Vacation Rental in ${property.location} | Costa Easy`;
const pageDescription = `Discover ${property.title} in ${property.location}. Browse details, amenities, and send an inquiry through Costa Easy.`;

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: "article",
  twitterCard: "summary_large_image",
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
});

const openInquiryModal = () => {
  isInquiryModalOpen.value = true;
};
</script>

<style lang="scss" scoped>
.property-detail-page {
  padding-bottom: space(120);

  .property-detail-content {
    padding-top: space(24);
  }

  .content-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: space(24);
  }

  .content-main {
    min-width: 0;
  }

  .content-sidebar {
    display: none;
  }

  .content-map {
    width: 100%;
  }

  .mobile-inquiry {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 80;
    background: color(grey-100);
    border-top: pxToRem(1) solid color(grey-300);
    border-radius: space(16) space(16) 0 0;
    padding: space(12) space(16) space(32);
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: space(48);

    .price {
      .amount {
        margin: 0;
        color: color(grey-900);
        font-size: pxToRem(36);
        font-weight: $font-weight-semibold;
        line-height: 1;
      }

      .unit {
        margin: 0;
        color: color(grey-900);
        font-size: pxToRem(14);
      }
    }
  }
}

@include media-up(lg) {
  .property-detail-page {
    padding-bottom: 0;

    .property-detail-content {
      padding-top: space(32);
      padding-bottom: space(64);
    }

    .content-grid {
      grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
      align-items: start;
      gap: space(64);
    }

    .content-sidebar {
      display: block;
      position: sticky;
      top: calc(space(160) + #{space(24)});
    }

    .mobile-inquiry {
      display: none;
    }
  }
}
</style>

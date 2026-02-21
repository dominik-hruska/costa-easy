<template>
  <div class="footer">
    <div class="container">
      <div class="top-level">
        <div class="content">
          <h2 class="mb-16">Ready to Start Your Adventure?</h2>
          <p class="mb-32">
            Let us help you find the perfect property for your Costa Rica
            vacation
          </p>
        </div>

        <div><AtomButton link="/contact">Get in touch</AtomButton></div>
      </div>

      <div class="medium-level-wrapper">
        <div class="medium-low-level">
          <p class="title">Costa Easy</p>

          <p class="description mb-16">
            Your gateway to paradise. Discover the best vacation rentals in
            Costa Rica.
          </p>

          <div class="links">
            <AtomLink to="mailto:info@costaeasy.com"
              >info@costaeasy.com</AtomLink
            >
            <AtomLink to="tel:+50612345678">+506 1234 5678</AtomLink>
          </div>
        </div>

        <div class="medium-level">
          <div>
            <p class="title">Costa Easy</p>

            <ul>
              <li><AtomLink to="/properties">Properties</AtomLink></li>
              <li><AtomLink to="/activities">Activities</AtomLink></li>
              <li><AtomLink to="/about">About</AtomLink></li>
              <li><AtomLink to="/contact">Contact</AtomLink></li>
              <li>
                <AtomLink to="/terms-and-conditions"
                  >Terms and conditions</AtomLink
                >
              </li>
            </ul>
          </div>

          <div class="social-wrapper">
            <p class="title">Follow us</p>

            <div class="socials">
              <AtomLink
                to="https://www.instagram.com"
                new-window
                aria-label="Instagram">
                <img :src="InstagramImg" alt="" />
              </AtomLink>
              <AtomLink
                to="https://www.youtube.com"
                new-window
                aria-label="YouTube">
                <img :src="YoutubeImg" alt="" />
              </AtomLink>
            </div>
          </div>
        </div>

        <div class="email-wrapper">
          <p>Get the latest deals and travel tips delivered to your inbox.</p>

          <InputEmail />
        </div>
      </div>

      <FooterWordmark />

      <div class="low-level-wrapper">
        <div class="privacy-wrapper">
          <AtomLink to="/terms-and-conditions">Terms and conditions</AtomLink>
          <span>/</span> <AtomLink to="/about">About</AtomLink> <span>/</span>
          <AtomLink to="/contact">Contact</AtomLink>
        </div>

        <div class="copyright-wrapper">
          <p>© {{ currentYear }} — Copyright</p>
          <p>website by DomJul</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AtomButton from "./atoms/AtomButton.vue";
import AtomLink from "./atoms/AtomLink.vue";
import FooterWordmark from "./FooterWordmark.vue";
import InputEmail from "./InputEmail.vue";
import InstagramImg from "~/assets/img/instagram.svg";
import YoutubeImg from "~/assets/img/youtube.svg";

const currentYear = new Date().getFullYear();
</script>

<style lang="scss" scoped>
.footer {
  --footer-bg-color: #0b0f17;
  background-color: var(--footer-bg-color);
  padding-top: space(120);
  padding-bottom: space(48);
  position: relative;
  overflow: hidden;
  isolation: isolate;

  &::before,
  &::after {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 70%;
    pointer-events: none;
    z-index: 0;
  }

  &::before {
    background-image: url("~/assets/img/footer-bg-img.jpg");
    background-size: cover;
    background-position: top center;
    background-repeat: no-repeat;
    opacity: 0.92;
    filter: saturate(1.04) contrast(1.03);
    transform: translateZ(0);
  }

  &::after {
    background-image: linear-gradient(
      180deg,
      rgba(8, 14, 32, 0.05) 0%,
      rgba(9, 16, 38, 0.38) 46%,
      rgba(6, 11, 27, 0.92) 100%
    );
    background-size: 100% 100%;
    background-position: top;
    background-repeat: no-repeat;
    transform: translateZ(0);
  }

  @supports (-webkit-touch-callout: none) {
    &::before {
      opacity: 0.96;
      filter: saturate(1.12) contrast(1.08);
    }

    &::after {
      background-image: linear-gradient(
        180deg,
        rgba(8, 15, 36, 0.03) 0%,
        rgba(10, 18, 45, 0.34) 44%,
        rgba(6, 11, 27, 0.9) 100%
      );
    }
  }

  .container {
    position: relative;
    z-index: 1;
  }

  .top-level {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    color: color(grey-100);
    margin-bottom: space(120);

    .content {
      max-width: pxToRem(624);

      p {
        @include media-up(md) {
          font-size: pxToRem(20);
        }
      }
    }
  }

  .medium-level-wrapper {
    @include media-up(xl) {
      display: flex;
      gap: space(48);
      margin-inline: space(48);
      padding-bottom: space(160);
    }

    .title {
      color: color(grey-300);
      font-weight: $font-weight-medium;
      margin-bottom: space(24);
      opacity: 0.4;
    }

    .medium-low-level {
      margin-bottom: space(16);

      .description {
        color: color(grey-300);
        max-width: pxToRem(260);
      }

      .links {
        color: color(grey-300);
        display: grid;
        text-decoration: underline;
        gap: pxToRem(6);

        :deep(a) {
          display: inline-flex;
          width: fit-content;
          text-decoration: underline;
          text-decoration-thickness: pxToRem(1.2);
          text-underline-offset: pxToRem(2);
          transition:
            color 0.22s ease,
            text-decoration-color 0.22s ease,
            transform 0.22s ease;

          &:hover,
          &:focus-visible {
            color: color(grey-100);
            text-decoration-color: rgba(color(grey-100), 0.85);
            transform: translateX(pxToRem(2));
          }
        }
      }
    }

    .medium-level {
      display: flex;
      gap: space(64);
      margin-bottom: space(48);

      @include media-up(xl) {
        gap: space(160);
      }

      ul {
        padding: 0;
        color: color(grey-300);

        li {
          list-style: none;
          margin-bottom: pxToRem(6);

          :deep(a) {
            display: inline-flex;
            width: fit-content;
            text-decoration-thickness: pxToRem(1.2);
            text-underline-offset: pxToRem(2);
            transition:
              color 0.22s ease,
              text-decoration-color 0.22s ease,
              transform 0.22s ease;

            &:hover,
            &:focus-visible {
              color: color(grey-100);
              text-decoration-color: rgba(color(grey-100), 0.75);
              transform: translateX(pxToRem(2));
            }
          }
        }
      }

      .social-wrapper {
        .socials {
          display: inline-flex;
          gap: space(24);

          :deep(a) {
            width: pxToRem(40);
            height: pxToRem(40);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background: rgba(color(grey-100), 0.04);
            transition:
              transform 0.22s ease,
              background-color 0.22s ease,
              box-shadow 0.22s ease;

            &:hover,
            &:focus-visible {
              transform: translateY(pxToRem(-2)) scale(1.04);
              background: rgba(color(grey-100), 0.12);
              box-shadow: 0 pxToRem(8) pxToRem(20) rgba(color(grey-900), 0.35);
            }

            img {
              transition: transform 0.22s ease;
            }

            &:hover img,
            &:focus-visible img {
              transform: scale(1.05);
            }
          }
        }
      }
    }

    .email-wrapper {
      margin-bottom: space(32);

      @include media-up(xl) {
        margin-left: auto;
        max-width: pxToRem(280);
      }

      p {
        font-size: pxToRem(18);
        color: color(grey-400);
        margin-bottom: space(32);
        font-weight: $font-weight-medium;

        @include media-up(md) {
          font-size: pxToRem(20);
        }
      }
    }
  }

  .low-level-wrapper {
    @include media-up(xl) {
      display: flex;
      justify-content: space-between;
    }
  }

  .privacy-wrapper {
    display: inline-flex;
    flex-wrap: wrap;
    gap: space(4);
    margin-bottom: space(24);
    color: color(grey-600);
    text-transform: uppercase;
    font-size: pxToRem(12);

    @include media-up(xl) {
      margin-bottom: 0;
    }

    :deep(a) {
      text-decoration: underline;
      text-decoration-skip-ink: auto;
      text-decoration-thickness: pxToRem(1.2);
      text-underline-offset: pxToRem(2);
      transition:
        color 0.22s ease,
        text-decoration-color 0.22s ease,
        opacity 0.22s ease;

      &:hover,
      &:focus-visible {
        color: color(grey-300);
        text-decoration-color: rgba(color(grey-300), 0.8);
        opacity: 1;
      }
    }

    span {
      text-decoration: none;
    }
  }

  .copyright-wrapper {
    display: flex;
    justify-content: space-between;
    color: color(grey-600);
    font-size: pxToRem(12);
    gap: space(32);
  }
}
</style>

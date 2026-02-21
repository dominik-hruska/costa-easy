import fonts from "./app/config/fonts";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  app: {
    pageTransition: {
      name: "page",
      mode: "out-in",
    },
  },

  devServer: {
    // Bind to all interfaces so custom hostnames like bs-local.com work during dev.
    host: "0.0.0.0",
  },

  modules: ["@nuxt/fonts"],

  css: ["@/assets/scss/main.scss"],

  fonts: {
    ...fonts,
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [
        "/",
        "/properties",
        "/properties/ocean-breeze-villa",
        "/properties/jungle-hideaway",
        "/properties/sunset-ridge-residence",
        "/properties/volcano-view-lodge",
        "/properties/pacific-retreat-house",
        "/activities",
        "/activities/jungle-yoga-nosara",
        "/activities/ocean-wellness-massage",
        "/activities/volcano-hot-springs-experience",
        "/activities/sunset-catamaran-cruise",
        "/activities/rainforest-zipline-adventure",
        "/about",
        "/contact",
        "/terms-and-conditions",
      ],
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: (source: string, filename: string) => {
            const normalized = filename.replace(/\\/g, "/");
            const skip =
              normalized.endsWith("/assets/scss/_functions.scss") ||
              normalized.endsWith("/assets/scss/_globals.scss") ||
              normalized.endsWith("/assets/scss/_variables.scss");

            return skip
              ? source
              : `@use "@/assets/scss/globals" as *;\n${source}`;
          },
          quietDeps: true,
          silenceDeprecations: ["import"],
        },
      },
    },
  },
});

import type { ModuleOptions } from "@nuxt/fonts";

const fontsConfig: Partial<ModuleOptions> = {
  families: [
    {
      global: true,
      provider: "google",
      name: "Manrope",
      weights: ["200..800"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
};

export default fontsConfig;

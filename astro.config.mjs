import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  adapter: vercel({
    functionPerRoute: true,
    isr: {
      // Enable time-based ISR so per-route Cache-Control headers are respected on Vercel.
      expiration: 60 * 60
    }
  }),
  i18n: {
    locales: ["zh-cn", "en"],
    defaultLocale: "zh-cn",
    routing: {
      prefixDefaultLocale: false
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
});

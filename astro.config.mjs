import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

const astroPrerenderEntrypoint = fileURLToPath(
  import.meta.resolve("astro/entrypoints/prerender")
);

export default defineConfig({
  site: "https://www.biss.click",
  output: "server",
  adapter: vercel({
    isr: {
      // Keep daily content fresh on the homepage and daily page.
      expiration: 10 * 60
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
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "astro/entrypoints/prerender": astroPrerenderEntrypoint
      }
    }
  }
});

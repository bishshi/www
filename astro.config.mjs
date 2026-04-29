import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

const astroPrerenderEntrypoint = fileURLToPath(
  new URL("./node_modules/astro/dist/entrypoints/prerender.js", import.meta.url)
);

export default defineConfig({
  output: "server",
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
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "astro/entrypoints/prerender": astroPrerenderEntrypoint
      }
    }
  }
});

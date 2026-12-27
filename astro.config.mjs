// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  site: "https://Jaydev-1510.github.io",
  base: "/karbonly",
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Josefin Sans",
      cssVariable: "--font-josefin-sans",
    },
    {
      provider: fontProviders.google(),
      name: "Quicksand",
      cssVariable: "--font-quicksand",
    },
  ],
});

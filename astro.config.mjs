import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
// Note: @astrojs/sitemap was dropped — its 3.7.7 build hook is
// incompatible with the Astro 4.16 resolved by this template
// ("Cannot read properties of undefined (reading 'reduce')").
// The sitemap is a static file in public/sitemap.xml instead,
// like the old site had.
export default defineConfig({
  site: 'https://sarveshk.dev',
  integrations: [mdx(), tailwind()]
});

import { defineConfig } from 'astro/config';
import compress from "astro-compress";

import robotsTxt from "astro-robots-txt";

// https://astro.build/config
export default defineConfig({
  integrations: [compress(), robotsTxt()],
  site: 'https://thomas-wildeboer.github.io/'
});
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://nexa-linux.us.ci', output:'static', trailingSlash:'always', integrations:[sitemap()]});

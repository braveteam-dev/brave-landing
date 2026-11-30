// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';

// `astro dev` runs on Node so the admin can write content files locally (Keystatic local mode).
// Builds use the Cloudflare adapter: pages are pre-rendered in Node (so they can read the content
// files) and only the admin (/keystatic) runs on the Worker, saving through Keystatic Cloud.
const isDev = process.argv.includes('dev');

export default defineConfig({
  adapter: isDev
    ? undefined
    : cloudflare({
        prerenderEnvironment: 'node',
        // Uploaded images are served as-is: no Cloudflare Images binding needed.
        imageService: 'passthrough',
      }),
  // The site has no user sessions: avoid provisioning a KV namespace for them.
  session: false,
  integrations: [react(), keystatic()],
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
      // `/` is redirected by public/_redirects (and src/pages/index.astro as a fallback).
      redirectToDefaultLocale: false,
    },
  },
});

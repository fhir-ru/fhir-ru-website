import { defineConfig } from 'astro/config';

export default defineConfig({
  base: process.env.FHIR_SITE_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});

export default defineNuxtConfig({
  compatibilityDate: '2026-10-02',
  devtools: { enabled: false },
  modules: ['@nuxt/ui', '@claylevering/auth-nuxt'],
  css: ['~/assets/main.css'],
  ui: { fonts: false },
  colorMode: { preference: 'dark' },
  runtimeConfig: { memberEmail: '' },
  claxxAuth: { hostedLoginSlug: process.env.NUXT_CLAXX_AUTH_HOSTED_LOGIN_SLUG },
  routeRules: {
    '/desk': { headers: { 'Cache-Control': 'private, no-store' } },
    '/api/releases': { headers: { 'Cache-Control': 'private, no-store' } }
  }
})

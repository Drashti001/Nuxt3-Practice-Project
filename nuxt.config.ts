// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
    modules: ['@pinia/nuxt'],


  // Bootstrap CSS import
  css: ['bootstrap/dist/css/bootstrap.min.css'],

  // Load Bootstrap JS on client-side
  app: {
    head: {
      script: [
        { src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js', defer: true },
      ],
    },
  },
})


// nuxt.config.ts
export default defineNuxtConfig({
  ssr: false, 
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  
  runtimeConfig: {
    public: {
      // Al dejarlo vacío, Nuxt buscará automáticamente en el .env 
      // una variable llamada NUXT_PUBLIC_YOUTUBE_API_KEY
      youtubeApiKey: '' 
    }
  }
})
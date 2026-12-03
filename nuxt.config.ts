import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
export default defineNuxtConfig({
  modules: ["nuxt-auth-utils", "@nuxthub/core"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  build: {
    transpile: ["vuetify"],
  },
  vite: {
    plugins: [vuetify({ autoImport: true })],
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  hub: {
    db: "postgresql",
  },
  runtimeConfig: {
    oauth: {
      oidc: {
        clientId: "",
        clientSecret: "",
        openidConfig: "",
      },
    },
  },
});

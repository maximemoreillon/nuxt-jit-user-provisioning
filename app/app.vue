<template>
  <v-app>
    <v-app-bar>
      <template #title> JIT User provisioning demo </template>
      <template #append v-if="loggedIn">
        <v-btn icon="mdi-format-list-bulleted" to="/items" />
        <v-btn icon="mdi-account" to="/login" />
      </template>
    </v-app-bar>
    <v-main>
      <v-container>
        <NuxtPage />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
const { loggedIn } = useUserSession();
</script>

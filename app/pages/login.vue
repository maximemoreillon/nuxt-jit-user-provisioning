<template>
  <v-card title="Login" max-width="30rem" class="mx-auto my-8">
    <v-card-text>
      <template v-if="loggedIn">
        <p>Current user:</p>
        <pre>{{ JSON.stringify(user, null, 2) }}</pre>
        <v-btn
          @click="clear"
          text="logout"
          block
          color="primary"
          prepend-icon="mdi-logout"
        />
      </template>
      <template v-else>
        <p>Currently not logged in</p>
        <v-btn
          text="Login"
          href="/auth/oidc"
          color="primary"
          block
          prepend-icon="mdi-login"
        />
      </template>
    </v-card-text>
  </v-card>
</template>

<script setup>
const { loggedIn, clear, user } = useUserSession();
</script>

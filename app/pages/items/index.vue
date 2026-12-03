<template>
  <v-row align="center" justify="space-between">
    <v-col cols="auto">
      <h1>Items</h1>
    </v-col>
    <v-col cols="auto">
      <v-btn
        prepend-icon="mdi-plus"
        text="Create"
        @click="create()"
        color="primary"
      />
    </v-col>
  </v-row>

  <v-data-table v-if="data" :headers="headers" :items="data.items">
  </v-data-table>
</template>

<script setup lang="ts">
const { data, refresh } = await useFetch("/api/items");

async function create() {
  await $fetch("/api/items", { method: "POST" });
  refresh();
}

const headers = [
  { key: "name", title: "Name" },
  { key: "user_id", title: "User" },
];
</script>

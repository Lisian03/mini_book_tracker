<template>
  <div>
    <h2>{{ title }}</h2>
    <p>Autor: {{ author }}</p>
    <p>Status: {{ read ? 'Pročitano' : 'Nepročitano' }}</p>
    <button @click="$emit('mark-read')">Promijeni status</button>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  author: String,
  read: Boolean
});
</script>

<style scoped>
h2 { color: teal; }
</style>

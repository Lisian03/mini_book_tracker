<template>
  <div v-if="book">
    <h1>{{ book.title }}</h1>
    <p>Autor: {{ book.author }}</p>
    <p>Status: {{ book.read ? 'Pročitano' : 'Nepročitano' }}</p>
  </div>
  <p v-else>Učitavanje...</p>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useBookStore } from '../stores/bookStore';

const route = useRoute();
const bookStore = useBookStore();
const book = ref(null);

onMounted(() => {
  const id = Number(route.params.id);
  book.value = bookStore.books.find(b => b.id === id);
  console.log('Pronađena knjiga:', book.value);
});
</script>

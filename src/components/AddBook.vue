<template>
  <div>
    <input v-model="newBook.title" placeholder="Naslov knjige" />
    <input v-model="newBook.author" placeholder="Autor" />
    <button @click="submitBook">Dodaj knjigu</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const newBook = ref({ title: '', author: '' });

const emit = defineEmits(['book-added']);

function submitBook() {
  if (!newBook.value.title || !newBook.value.author) return;
  emit('book-added', { ...newBook.value });
  newBook.value.title = '';
  newBook.value.author = '';
}
</script>

<style scoped>
input { margin: 5px; }
</style>

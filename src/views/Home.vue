<template>
  <div>
    <h1>{{ greeting }}</h1> <!-- interpolation / one-way binding -->
    <p>Pročitane knjige: {{ readBooks.length }}</p> <!-- computed -->
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useBookStore } from '../stores/bookStore';

const greeting = ref('Dobrodošli u Mini Book Tracker!'); // one-way binding

const bookStore = useBookStore();

const readBooks = computed(() => bookStore.books.filter(b => b.read));
</script>

<template>
  <div>
    <AddBook @book-added="addBook" /> <!-- komponenta sa stanjem + emit event -->
    <div v-for="book in bookStore.books" :key="book.id">
      <BookCard
        :title="book.title"
        :author="book.author"
        :read="book.read"
        @mark-read="toggleRead(book.id)"
      />
    </div>
  </div>
</template>

<script setup>
import AddBook from '../components/AddBook.vue';
import BookCard from '../components/BookCard.vue';
import { useBookStore } from '../stores/bookStore';

const bookStore = useBookStore();

function addBook(book) {
  bookStore.addBook(book);
}

function toggleRead(id) {
  bookStore.toggleRead(id);
}
</script>

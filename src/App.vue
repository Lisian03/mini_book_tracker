<template>
  <div id="app">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/books">Books</router-link>
    </nav>

    <router-view /> 
  </div>
</template>

<script setup>
  import { onMounted } from 'vue';
import { useBookStore } from './stores/bookStore';

const bookStore = useBookStore();

onMounted(() => {
  bookStore.fetchBooks();
});
</script>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  margin: 20px;
}
nav a {
  margin: 0 10px;
  text-decoration: none;
  color: #42b983;
}
nav a.router-link-exact-active {
  font-weight: bold;
}
</style>

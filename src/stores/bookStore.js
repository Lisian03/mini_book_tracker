import { defineStore } from 'pinia';
import { ref } from 'vue';

const STORAGE_KEY = 'books';

export const useBookStore = defineStore('bookStore', () => {
  const books = ref([]);

  // Pomoćna funkcija za spremanje u localStorage
  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books.value));
  }

  // Asinkroni dohvat knjiga (vlastiti storage)
async function fetchBooks() {
  return new Promise(resolve => {
    setTimeout(() => {
      const data = localStorage.getItem(STORAGE_KEY);

      if (data) {
        books.value = JSON.parse(data);
      } else {
        books.value = [
          { id: 1, title: 'Vue 3 Osnove', author: 'Evan You', read: false },
          { id: 2, title: 'JavaScript', author: 'Brendan Eich', read: true }
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books.value));
      }

      resolve();
    }, 300);
  });
}

  function addBook(book) {
    books.value.push({
      ...book,
      id: Date.now(),
      read: false
    });
    saveToStorage();
  }

  function toggleRead(id) {
    const book = books.value.find(b => b.id === id);
    if (book) {
      book.read = !book.read;
      saveToStorage();
    }
  }

  return {
    books,
    fetchBooks,
    addBook,
    toggleRead
  };
});

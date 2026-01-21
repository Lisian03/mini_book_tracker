import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';

const Books = () => import('../views/Books.vue'); // lazy load
const BookDetails = () => import('../views/BookDetails.vue'); // lazy load
const NotFound = () => import('../views/NotFound.vue');

const routes = [
  { path: '/', component: Home },
  { path: '/books', component: Books },
  { path: '/books/:id', component: BookDetails },
  { path: '/:pathMatch(.*)*', component: NotFound }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;

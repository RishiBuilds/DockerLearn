import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ModuleView from '../views/ModuleView.vue'
import ProgressView from '../views/ProgressView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/modules/:id',
      name: 'module',
      component: ModuleView,
    },
    {
      path: '/progress',
      name: 'progress',
      component: ProgressView,
    },
  ],
})

export default router

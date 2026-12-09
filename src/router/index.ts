import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { letterById } from '@/data/letters'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    // Раздел «Азбука»: сетка букв → одна буква с анимацией артикуляции.
    { path: '/abc', name: 'abc', component: () => import('@/views/AlphabetView.vue') },
    {
      path: '/abc/:id',
      name: 'letter',
      component: () => import('@/views/LetterView.vue'),
      beforeEnter: (to) => (letterById(String(to.params.id)) ? true : { name: 'abc' }),
    },
    // Раздел «Игра»: пока заглушка.
    { path: '/play', name: 'play', component: () => import('@/views/PlayView.vue') },
    // Альбом наклеек и звёзд (агент 3).
    { path: '/stickers', name: 'stickers', component: () => import('@/views/StickersView.vue') },
    ...(import.meta.env.DEV
      ? [{ path: '/art', name: 'art', component: () => import('@/views/ArtView.vue') }]
      : []),
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
  ],
})

export default router

import { createRouter, createWebHistory } from 'vue-router'
import BerandaView from '../views/BerandaView.vue'
import WisataView from '../views/WisataView.vue'
import WisataDetailView from '../views/WisataDetailView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'beranda', component: BerandaView },
    { path: '/wisata', name: 'wisata', component: WisataView },
    { path: '/wisata/:id', name: 'wisata-detail', component: WisataDetailView },
    { path: '/tentang', name: 'tentang', component: TentangView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router
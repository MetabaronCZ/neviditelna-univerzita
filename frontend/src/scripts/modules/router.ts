import { createWebHistory, createRouter } from 'vue-router';
import DomainDetailPage from 'components/pages/DomainDetailPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/:pathMatch(.*)*', component: DomainDetailPage }],
});

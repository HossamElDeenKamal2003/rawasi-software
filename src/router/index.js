import { createRouter, createWebHistory } from 'vue-router'
import SoftwareView from '../views/SoftwareView.vue'
import ContractingView from '../views/ContractingView.vue'

const routes = [
  {
    path: '/',
    name: 'software',
    component: SoftwareView
  },
  {
    path: '/contracting',
    name: 'contracting',
    component: ContractingView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
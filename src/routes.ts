import { createRouter, createMemoryHistory, type RouteRecordRaw, type Router } from 'vue-router'
import Home from './components/page/Home.vue'
import Projects from './components/page/Projects.vue'
import Principal from './components/layout/Principal.vue'
import NewProject from './components/page/NewProject.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: Principal,
    children: [
      { path: '', component: Home },
      { path: 'projects', component: Projects },
      { path: 'new', component: NewProject },
    ],
  },
]

export const vueRouter = (): Router => createRouter({ history: createMemoryHistory(), routes })

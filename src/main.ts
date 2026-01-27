import { createApp } from 'vue'
import App from './App.vue'
import { vueRouter } from './routes'
import './main.css'
import { createPinia } from 'pinia'
import { ProjectRepository, projectCategory, database } from './infrastructure/indexdb/index'

import { useProjectStore } from './stores/projectStore'

async function bootstrap() {
  const app = createApp(App)
  const pinia = createPinia()
  const router = vueRouter()

  app.use(router)
  app.use(pinia)

  const db = await database.open()
  const projectStore = useProjectStore()
  await projectStore.init(new ProjectRepository(db))

  app.mount('#app')
}

bootstrap()

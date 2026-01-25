import { createApp } from 'vue'
import App from './App.vue'
import { vueRouter } from './routes'
import './main.css'
import { createPinia } from 'pinia'
import { storage } from './infrastructure/indexdb/projectIndexDBStorage'
import { useProjectStore } from './stores/projectStore'

async function bootstrap() {
  const app = createApp(App)
  const pinia = createPinia()
  const router = vueRouter()

  app.use(router)
  app.use(pinia)

  await storage.init()
  const projectStore = useProjectStore()
  await projectStore.init(storage)

  app.mount('#app')
}

bootstrap()

import type { Project, ProjectStorage } from '@/domain/project'

class IndexedDBStorage implements ProjectStorage {
  private db!: IDBDatabase
  private readonly dbName = 'progressView'
  private readonly version = 1

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version)

      request.onupgradeneeded = () => {
        const db = request.result

        if (!db.objectStoreNames.contains('projects')) {
          const store = db.createObjectStore('projects', {
            keyPath: 'id',
          })

          store.createIndex('by_title', 'title', { unique: true })
          store.createIndex('by_created_on', 'createdOn')
        }
      }

      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onerror = () => {
        reject(request.error)
      }
    })
  }

  addProject(project: Project): Promise<string> {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('projects', 'readwrite')
      const store = tx.objectStore('projects')

      const id = crypto.randomUUID()
      project.id = id
      const request = store.add(project)

      request.onsuccess = () => resolve(id)
      request.onerror = () => reject(request.error)
    })
  }

  getProjects(): Promise<Project[]> {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('projects', 'readonly')
      const store = tx.objectStore('projects')

      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  deleteProject(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('projects', 'readwrite')
      const store = tx.objectStore('projects')

      const request = store.delete(id)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }
}

export const storage = new IndexedDBStorage()

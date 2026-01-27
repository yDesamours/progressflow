class AppDatabase {
  private db!: IDBDatabase
  private readonly name = 'progressView'
  private readonly version = 1

  private projectCategoryStoreName = 'projectCategory'
  private projectStoreName = 'projects'

  async open(): Promise<IDBDatabase> {
    if (this.db) return this.db

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.name, this.version)

      request.onupgradeneeded = () => {
        const createdDB = request.result

        if (!createdDB.objectStoreNames.contains(this.projectStoreName)) {
          const projectStore = createdDB.createObjectStore(this.projectStoreName, {
            keyPath: 'id',
          })
          projectStore.createIndex('by_title', 'title', { unique: true })
        }

        if (!createdDB.objectStoreNames.contains(this.projectCategoryStoreName)) {
          const categoryStore = createdDB.createObjectStore(this.projectCategoryStoreName, {
            keyPath: 'name',
          })
          categoryStore.put({ name: 'learning' })
          categoryStore.put({ name: 'fitness' })
          categoryStore.put({ name: 'work' })
          categoryStore.put({ name: 'fitness' })
        }
      }

      request.onsuccess = () => {
        this.db = request.result
        resolve(this.db)
      }

      request.onerror = () => reject(request.error)
    })
  }
}

export const database = new AppDatabase()

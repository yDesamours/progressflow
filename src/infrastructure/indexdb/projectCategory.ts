import type { ProjectCategorie, SettingStorage } from '@/domain/setting'

export default class SettingIndexDBStorage implements SettingStorage {
  private db: IDBDatabase

  private projectCategoryStoreName = 'projectCategory'

  constructor(db: IDBDatabase) {
    this.db = db
  }

  getProjectCategorie(): Promise<ProjectCategorie[]> {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('setting', 'readonly')
      const store = tx.objectStore(this.projectCategoryStoreName)
      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }
}

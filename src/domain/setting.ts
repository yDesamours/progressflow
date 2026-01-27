export interface ProjectCategorie {
  name: string
}

export interface SettingStorage {
  getProjectCategorie(): Promise<ProjectCategorie[]>
}

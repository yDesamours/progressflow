export interface Project {
  id: string
  title: string
  description?: string
  type: ProjectType
  createdOn: Date
}

export type ProjectType = 'marathon' | 'step' | 'habits'

export interface ProjectStorage {
  addProject(project: Project): Promise<string>
  getProjects(): Promise<Project[]>
  deleteProject(id: string): Promise<void>
}

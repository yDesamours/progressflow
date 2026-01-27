export interface Project {
  id: string
  title: string
  description?: string
  type: ProjectType
  createdOn: Date | null
  unit: string
  totalEffort: number
  frequency: string
  deadline: Date | null
  category: string
}

export type ProjectType = 'marathon' | 'step' | 'habits'

export interface ProjectStorage {
  addProject(project: Project): Promise<string>
  getProjects(): Promise<Project[]>
  deleteProject(id: string): Promise<void>
}

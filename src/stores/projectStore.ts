import { defineStore } from 'pinia'
import type { Project, ProjectStorage } from '@/domain/project'
import { computed, ref, toRaw } from 'vue'

export const useProjectStore = defineStore('projects', () => {
  const projects = ref<Project[]>([])
  const storage = ref<ProjectStorage | null>(null)

  const activeProjects = computed(() => projects.value.length)

  async function init(s: ProjectStorage) {
    storage.value = s
    projects.value = await s.getProjects()
  }

  async function addProject(project: Project) {
    if (!storage.value) return

    const clean = structuredClone(toRaw(project))
    await storage.value.addProject(clean)
    projects.value.push(clean)
  }

  async function deleteProject(id: string) {
    if (!storage.value) return
    await storage.value.deleteProject(id)
    projects.value = projects.value.filter((p) => p.id !== id)
  }

  return {
    projects,
    activeProjects,
    init,
    addProject,
    deleteProject,
  }
})

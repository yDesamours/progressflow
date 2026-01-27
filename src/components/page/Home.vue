<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '@/stores/projectStore'
import ProjectCard from '@/components/features/ProjectCard.vue'
import ProjectListItem from '@/components/features/ProjectListItem.vue'

import { storeToRefs } from 'pinia'
import {
  CheckCircleIcon,
  InformationCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/vue/16/solid'

const router = useRouter()
const projectStore = useProjectStore()

const viewMode = ref<'grid' | 'list'>('grid')
const filter = ref('all')

const { projects } = storeToRefs(useProjectStore())

const stats = computed(() => ({
  total: projects.value.length,
  active: projectStore.projects.filter((p) => p.category === 'active').length,
  completed: projectStore.projects.filter((p) => p.category === 'completed').length,
}))

const totalHours = computed(() => {
  return projectStore.projects.reduce((sum, project) => {
    if (project.unit === 'hour' || project.unit === 'minute') {
      return sum + (project.totalEffort || 0)
    }
    return sum
  }, 0)
})

const filteredProjects = computed(() => ({
  active: projects.value.filter((p) => p.category === 'active'),
  completed: projects.value.filter((p) => p.category === 'completed'),
  recent: [...projects.value]
    // .sort(
    //   (a, b) => b.createdOn.getTime() - a.createdOn.getTime(),
    // )
    .slice(0, 10),
}))

const recentActivity = computed(() => {
  // Simulation d'activités récentes
  return [
    {
      id: '1',
      type: 'progress',
      description: 'Completed "Learn Vue.js" project',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      projectId: '1',
    },
    {
      id: '2',
      type: 'create',
      description: 'Created "Fitness Challenge" project',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      projectId: '2',
    },
    {
      id: '3',
      type: 'update',
      description: 'Updated "Read 12 Books" deadline',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      projectId: '3',
    },
  ]
})

// Méthodes
const goToProject = (id: string) => {
  router.push(`/projects/${id}`)
}

const handleDeleteProject = async (id: string) => {
  if (confirm('Are you sure you want to delete this project?')) {
    await projectStore.deleteProject(id)
  }
}

const showTour = () => {
  // Implémenter le tour guidé
  console.log('Show tour')
}

const markAllAsToday = () => {
  // Implémenter la logique
  console.log('Mark all as today')
}

const exportProjects = async () => {
  try {
    const data = JSON.stringify(projectStore.projects, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `progressview-projects-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Export failed:', error)
  }
}

const showAnalytics = () => {
  router.push('/analytics')
}

const showReminders = () => {
  console.log('Show reminders')
}

const getActivity = (type: string) => {
  const icons: Record<string, any> = {
    progress: CheckCircleIcon,
    create: PlusIcon,
    update: PencilIcon,
    delete: TrashIcon,
  }
  return icons[type] || InformationCircleIcon
}

const getActivityColor = (type: string) => {
  const colors: Record<string, string> = {
    progress: 'bg-green-100 text-green-600',
    create: 'bg-blue-100 text-blue-600',
    update: 'bg-yellow-100 text-yellow-600',
    delete: 'bg-red-100 text-red-600',
  }
  return colors[type] || 'bg-gray-100 text-gray-600'
}

const formatTime = (timestamp: string) => {
  const now = new Date()
  const time = new Date(timestamp)
  const diff = now.getTime() - time.getTime()

  if (diff < 60000) return 'Just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
  return `${Math.floor(diff / 86400000)}d ago`
}
</script>

<template>
  <section class="py-12 md:py-20 px-4 sm:px-6 lg:px-8 mx-auto opacity-100">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          <span class="bg-primary bg-clip-text text-transparent"> Track Your Progress </span>
          <br />
          Achieve Your Goals
        </h1>
        <p class="text-lg md:text-xl text-black mb-8 leading-relaxed">
          Organize your projects, monitor your daily progress, and stay motivated with beautiful
          visualizations and smart reminders. All in one place.
        </p>
        <div class="flex flex-wrap gap-4">
          <router-link
            to="/new"
            class="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            <Plus class="w-5 h-5 mr-2" />
            Create New Project
          </router-link>
          <button
            @click="showTour"
            class="inline-flex items-center px-6 py-3 outline-1 outline-primary text-primary font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-all duration-200"
          >
            <Clock class="w-5 h-5 mr-2" />
            Start a timer
          </button>
        </div>
      </div>

      <div class="flex justify-center">
        <div class="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div class="grid grid-cols-2 gap-4">
            <div class="flex items-center">
              <div class="p-3 bg-blue-100 rounded-lg">
                <Folder class="w-6 h-6 text-blue-600" />
              </div>
              <div class="ml-4">
                <div class="text-3xl font-bold text-gray-900">{{ stats.total }}</div>
                <div class="text-sm text-gray-500">Active Projects</div>
              </div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-purple-600">42</div>
              <div class="text-sm text-gray-500">Day Streak</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
      <div>
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900">Your Projects</h2>
        <p class="text-gray-600 mt-2">Manage and track all your projects in one place</p>
      </div>

      <div class="flex items-center space-x-4">
        <!-- View Toggle -->
        <div class="flex bg-gray-100 p-1 rounded-lg">
          <button
            @click="viewMode = 'grid'"
            :class="viewMode === 'grid' ? 'bg-white shadow' : 'text-gray-500'"
            class="p-2 rounded-md transition-all duration-200"
          >
            <ViewGrid class="w-5 h-5" />
          </button>
          <button
            @click="viewMode = 'list'"
            :class="viewMode === 'list' ? 'bg-white shadow' : 'text-gray-500'"
            class="p-2 rounded-md transition-all duration-200"
          >
            <ViewList class="w-5 h-5" />
          </button>
        </div>

        <!-- Filter -->
        <select
          v-model="filter"
          class="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">All Projects</option>
          <option value="active">Active Only</option>
          <option value="completed">Completed</option>
          <option value="recent">Recently Updated</option>
        </select>
      </div>
    </div>

    <div v-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProjectCard
        v-for="project in projects"
        :key="project.id"
        :project="project"
        @click="goToProject(project.id)"
        @delete="handleDeleteProject"
      />
    </div>

    <div v-else class="space-y-4">
      <ProjectListItem
        v-for="project in projects"
        :key="project.id"
        :project="project"
        @click="goToProject(project.id)"
      />
    </div>

    <!-- Quick Actions -->
    <div v-if="projects.length > 0" class="mt-12">
      <h3 class="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button
          @click="markAllAsToday"
          class="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 text-left group"
        >
          <div
            class="p-3 bg-blue-100 rounded-lg w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-200"
          >
            <CheckCircle class="w-6 h-6 text-blue-600" />
          </div>
          <div class="font-medium text-gray-900">Mark All Today</div>
          <div class="text-sm text-gray-500 mt-1">Update all active projects</div>
        </button>

        <button
          @click="exportProjects"
          class="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 text-left group"
        >
          <div
            class="p-3 bg-green-100 rounded-lg w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-200"
          >
            <ArrowDownTray class="w-6 h-6 text-green-600" />
          </div>
          <div class="font-medium text-gray-900">Export Data</div>
          <div class="text-sm text-gray-500 mt-1">Download all projects</div>
        </button>

        <button
          @click="showAnalytics"
          class="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 text-left group"
        >
          <div
            class="p-3 bg-purple-100 rounded-lg w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-200"
          >
            <ChartBar class="w-6 h-6 text-purple-600" />
          </div>
          <div class="font-medium text-gray-900">View Analytics</div>
          <div class="text-sm text-gray-500 mt-1">See detailed insights</div>
        </button>

        <button
          @click="showReminders"
          class="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 text-left group"
        >
          <div
            class="p-3 bg-orange-100 rounded-lg w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-200"
          >
            <Bell class="w-6 h-6 text-orange-600" />
          </div>
          <div class="font-medium text-gray-900">Set Reminders</div>
          <div class="text-sm text-gray-500 mt-1">Configure notifications</div>
        </button>
      </div>
    </div>
  </section>

  <section v-if="recentActivity.length > 0" class="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <h2 class="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Recent Activity</h2>
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div class="divide-y divide-gray-100">
        <div
          v-for="activity in recentActivity"
          :key="activity.id"
          class="p-6 hover:bg-gray-50 transition-colors duration-200"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div :class="getActivityColor(activity.type)" class="p-3 rounded-lg">
                <component :is="getActivity(activity.type)" class="w-5 h-5" />
              </div>
              <div>
                <p class="font-medium text-gray-900">{{ activity.description }}</p>
                <p class="text-sm text-gray-500">{{ formatTime(activity.timestamp) }}</p>
              </div>
            </div>
            <router-link
              v-if="activity.projectId"
              :to="`/projects/${activity.projectId}`"
              class="text-blue-600 hover:text-blue-700 font-medium text-sm px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >
              View
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

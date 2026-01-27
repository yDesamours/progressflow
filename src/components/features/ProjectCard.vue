<template>
  <div
    class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 cursor-pointer group"
    @click="$emit('click')"
  >
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3
          class="font-bold text-gray-900 text-lg mb-1 group-hover:text-blue-600 transition-colors"
        >
          {{ project.title }}
        </h3>
        <span class="inline-block px-2 py-1 text-xs font-medium rounded-full" :class="statusColor">
          {{ project.category }}
        </span>
      </div>
      <button
        @click.stop="$emit('delete', project.id)"
        class="text-gray-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-colors"
      >
        <Trash class="w-5 h-5" />
      </button>
    </div>

    <p class="text-gray-600 text-sm mb-4 line-clamp-2">
      {{ project.description }}
    </p>

    <div class="space-y-3">
      <!-- Progress Bar -->
      <div>
        <div class="flex justify-between text-sm mb-1">
          <span class="text-gray-700">Progress</span>
          <span class="font-medium text-gray-900">{{ 0 }}%</span>
        </div>
        <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            class="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
            :style="{ width: `${0}%` }"
          ></div>
        </div>
      </div>

      <!-- Stats -->
      <div class="flex justify-between text-sm text-gray-500">
        <span class="flex items-center">
          <Clock class="w-4 h-4 mr-1" />
          {{ project.unit }}: {{ project.totalEffort }}
        </span>
        <span> Due: {{ 12 }} </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/domain/project'

const props = defineProps<{ project: Project }>()

const statusColor = computed(() => {
  switch (props.project.category) {
    case 'active':
      return 'bg-green-100 text-green-800'
    case 'completed':
      return 'bg-blue-100 text-blue-800'
    case 'archived':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
})

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
  })
}
</script>

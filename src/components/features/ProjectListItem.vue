<template>
  <div
    class="bg-white rounded-xl shadow p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
    @click="$emit('click')"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <div class="flex-shrink-0">
          <div
            class="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center"
          >
            <Folder class="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div>
          <h3 class="font-bold text-gray-900">{{ project.title }}</h3>
          <p class="text-sm text-gray-500">{{ project.description }}</p>
        </div>
      </div>
      <div class="flex items-center space-x-6">
        <div class="text-right">
          <div class="font-medium text-gray-900">{{ 0 }}%</div>
          <div class="text-sm text-gray-500">Progress</div>
        </div>
        <ChevronRight class="w-5 h-5 text-gray-400" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '@/domain/project'

defineProps<{ project: Project }>()
</script>

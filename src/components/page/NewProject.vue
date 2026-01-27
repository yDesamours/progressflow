<script setup lang="ts">
import { reactive } from 'vue'
import { useProjectStore } from '@/stores/projectStore'
import type { Project } from '@/domain/project'
import { PlusIcon } from '@heroicons/vue/16/solid'
const projectStore = useProjectStore()

const project = reactive<Project>({
  title: '',
  type: 'marathon',
  description: '',
  unit: '',
  totalEffort: 0,
  frequency: 'week',
  deadline: null,
  category: '',
  id: '',
  createdOn: null,
})
const handleSubmit = () => {
  projectStore.addProject(project)
}
const handleCancel = () => {
  if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
    console.log('Form cancelled')
  }
}
</script>

<template>
  <section class="p-8 rounded-2xl my-8">
    <div class="mb-8">
      <div class="flex items-center gap-3 mb-2">
        <div class="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
          <PlusIcon />
        </div>
        <h1 class="text-3xl font-bold text-gray-900">New Project</h1>
      </div>
      <p class="text-gray-600 ml-13">
        Create a new project and define its objectives. All fields marked with
        <span class="text-red-500">*</span> are required.
      </p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-10">
      <div class="flex gap-2">
        <div
          class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100"
        >
          <div class="flex items-center gap-2 mb-6">
            <div class="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <PlusIcon />
            </div>
            <legend class="text-xl font-semibold text-gray-900">Project Overview</legend>
            <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Required</span>
          </div>

          <div class="space-y-6">
            <div class="flex flex-col gap-2">
              <label for="title" class="text-sm font-medium text-gray-700 flex items-center gap-1">
                Project Title <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                v-model="project.title"
                placeholder="Enter a descriptive project name"
                class="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                required
              />
              <p class="text-xs text-gray-500">
                Choose a clear and concise title for your project.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="flex flex-col gap-2">
                <label for="type" class="text-sm font-medium text-gray-700 flex items-center gap-1">
                  Project Type <span class="text-red-500">*</span>
                </label>
                <div class="relative">
                  <select
                    name="type"
                    id="type"
                    v-model="project.type"
                    class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-200"
                    required
                  >
                    <option value="" disabled selected>Select a project type</option>
                    <option value="marathon">Marathon</option>
                    <option value="habitude">Habits</option>
                    <option value="etape">Steps</option>
                  </select>
                  <div
                    class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3"
                  >
                    <svg
                      class="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div class="flex flex-col gap-2">
                <label for="category" class="text-sm font-medium text-gray-700">
                  Category (Optional)
                </label>
                <div class="relative">
                  <select
                    name="category"
                    id="category"
                    class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-200"
                  >
                    <option value="" selected>Select a category</option>
                    <option value="learning">Learning</option>
                    <option value="fitness">Fitness</option>
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                  </select>
                  <div
                    class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3"
                  >
                    <svg
                      class="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-2">
              <label for="description" class="text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                v-model="project.description"
                placeholder="Describe your project objectives, scope, and any important details..."
                class="px-4 py-3 rounded-lg border border-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
              />
              <div class="flex justify-between items-center">
                <p class="text-xs text-gray-500">Provide a detailed description of your project.</p>
                <span class="text-xs text-gray-400">{{ project.description?.length }}/500</span>
              </div>
            </div>
          </div>
        </div>

        <div
          class="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-6 border border-emerald-100"
        >
          <div class="flex items-center gap-2 mb-6">
            <div class="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
              <svg
                class="w-4 h-4 text-emerald-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <legend class="text-xl font-semibold text-gray-900">Project Objectives</legend>
            <span class="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full"
              >Required</span
            >
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="flex flex-col gap-2">
              <label for="unit" class="text-sm font-medium text-gray-700 flex items-center gap-1">
                Measurement Unit <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <select
                  name="unit"
                  id="unit"
                  v-model="project.unit"
                  class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none transition-all duration-200"
                  required
                >
                  <option value="" disabled selected>Select a unit</option>
                  <option value="minute">Minutes</option>
                  <option value="hour">Hours</option>
                  <option value="page">Pages</option>
                  <option value="chapter">Chapters</option>
                  <option value="lesson">Lessons</option>
                  <option value="quizz">Quizzes</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3">
                  <svg
                    class="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-2">
              <label
                for="total-effort"
                class="text-sm font-medium text-gray-700 flex items-center gap-1"
              >
                Total Effort <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  type="number"
                  name="total-effort"
                  id="total-effort"
                  v-model="project.totalEffort"
                  step="1"
                  min="1"
                  placeholder="e.g., 100"
                  class="w-full px-4 py-3 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                  required
                />
                <div class="absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg
                    class="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <p class="text-xs text-gray-500">Total amount of work required.</p>
            </div>

            <div class="flex flex-col gap-2">
              <label
                for="frequence"
                class="text-sm font-medium text-gray-700 flex items-center gap-1"
              >
                Frequency <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <select
                  name="frequence"
                  id="frequence"
                  v-model="project.frequency"
                  class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none transition-all duration-200"
                  required
                >
                  <option value="" disabled selected>Select frequency</option>
                  <option value="day">Per Day</option>
                  <option value="week">Per Week</option>
                  <option value="month">Per Month</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3">
                  <svg
                    class="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-2">
              <label
                for="deadline"
                class="text-sm font-medium text-gray-700 flex items-center gap-1"
              >
                Target Completion Date <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  type="date"
                  id="deadline"
                  name="deadline"
                  v-model="project.deadline"
                  class="w-full px-4 py-3 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  required
                />
                <div class="absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg
                    class="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <p class="text-xs text-gray-500">Set a realistic deadline for your project.</p>
            </div>
          </div>

          <!-- Progress Preview -->
          <div
            v-if="project.totalEffort && project.deadline"
            class="mt-8 p-4 bg-white rounded-lg border border-gray-200"
          >
            <h3 class="font-medium text-gray-900 mb-3">Progress Preview</h3>
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600">Daily Target</span>
                <span class="font-medium text-gray-900"> {{ project.unit || 'units' }}</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-emerald-500 h-2.5 rounded-full" :style="{ width: '0%' }"></div>
              </div>
              <p class="text-xs text-gray-500 text-center">
                You'll need to complete approximately
                {{ project.unit || 'units' }} per day to reach your goal.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        class="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200"
      >
        <div class="text-sm text-gray-600">
          <svg class="inline w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          All information can be edited later in project settings.
        </div>

        <div class="flex gap-3">
          <button
            type="button"
            @click="handleCancel"
            class="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            class="px-6 py-3 rounded-lg bg-primary text-white font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md hover:shadow-lg"
          >
            <div class="flex items-center gap-2">
              <Plus />
              Create Project
            </div>
          </button>
        </div>
      </div>
    </form>
  </section>
</template>

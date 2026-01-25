<script setup lang="ts">
import { reactive } from 'vue'
import ProjectCard from '../features/ProjectCard.vue'
import type { Project } from '@/types/project'

const projects = reactive<Project[]>([])
</script>

<template>
  <section>
    <h2>Create a new Project</h2>
    <button>New</button>
  </section>
  <section>
    <h2>Active Projects</h2>
    <ul>
      <li v-for="project in projects" :key="project.id">
        <ProjectCard :project="project" />
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { useProjectStore } from '@/stores/projectStore'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const { activeProjects } = storeToRefs(useProjectStore())

const activeProject = ref(2)
</script>

<template>
  <h1>Dashboard</h1>
  <section>
    <h2>Last Progress:</h2>
  </section>
  <section>
    <p>Active Projects: {{ activeProjects }}</p>
  </section>
</template>

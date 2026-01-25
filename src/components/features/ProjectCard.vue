<script setup lang="ts">
import type { Project } from '@/types/project'

defineProps<{ project: Project }>()
</script>

<template>
  <h4>{{ project.title }}</h4>
</template>

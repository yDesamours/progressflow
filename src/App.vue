<script setup lang="ts">
import { ref } from 'vue'

const page = ref('home')
</script>

<template>
  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
}
</style>

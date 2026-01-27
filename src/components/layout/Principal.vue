<script setup lang="ts">
import Header from '../features/Header.vue'
import NavSidebar from '../features/NavSidebar.vue'
</script>

<template>
  <NavSidebar />
  <div class="flex flex-col gap-2 flex-1">
    <main class="shadow-2xl rounded-2xl flex-1">
      <RouterView />
    </main>
  </div>
</template>

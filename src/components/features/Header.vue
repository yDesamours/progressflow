<script setup lang="ts">
defineEmits(['new'])
</script>

<template>
  <header
    class="rounded-4xl shadow-xl px-8 py-2 flex justify-between items-center bg-secondary fill"
  >
    <h1 class="text-xl font-bold">
      <RouterLink to="/">ProgressFlow</RouterLink>
    </h1>

    <nav aria-label="User actions">
      <ul>
        <li class="bg-slate-900 px-4 py-2 text-white rounded-sm font-bold">
          <RouterLink to="/login">Login</RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

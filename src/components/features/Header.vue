<script setup lang="ts">
defineEmits(['new'])
const mainNav = [{ to: '/new', text: 'New' }]
</script>

<template>
  <header
    class="rounded-4xl shadow-xl my-8 px-8 py-2 flex justify-between items-center bg-secondary"
  >
    <h1 class="text-xl font-bold">
      <RouterLink to="/">ProgressFlow</RouterLink>
    </h1>

    <nav aria-label="Primary navigation">
      <ul>
        <li v-for="{ to, text } in mainNav">
          <RouterLink :to="to" class="font-semibold" exact-active-class="font-bold underline">{{
            text
          }}</RouterLink>
        </li>
      </ul>
    </nav>

    <nav aria-label="User actions">
      <ul>
        <li class="bg-slate-900 px-4 py-2 text-white rounded-sm font-bold">
          <RouterLink to="/login">Login</RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import type { FunctionalComponent } from 'vue'
import { HomeIcon, PencilIcon } from '@heroicons/vue/16/solid'

interface NavItemProps {
  to: string
  text: string
  icon: FunctionalComponent
}

const routes: NavItemProps[] = [
  { text: 'Home', to: '/', icon: HomeIcon },
  { text: 'Projects', to: '/', icon: PencilIcon },
]
</script>

<template>
  <nav class="rounded-4xl px-2 py-2 text-sm bg-background shadow-2xl h-[98dvh] sticky top-0">
    <router-link to="/">
      <figure class="w-12 h-15 mx-auto">
        <img class="object-contain" src="/public/logo.png" alt="" />
      </figure>
    </router-link>
    <ul class="whitespace-nowrap space-y-4">
      <li v-for="r in routes">
        <router-link :to="r.to"
          ><div class="flex flex-col items-center">
            <component :is="r.icon" v-bind="{ class: 'w-5 h-5 text-primary' }" />
            <span>{{ r.text }}</span>
          </div></router-link
        >
      </li>
    </ul>
  </nav>
</template>

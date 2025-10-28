<template>
  <div class="flex h-screen overflow-hidden bg-background">
    <Sidebar
      :is-collapsed="isSidebarCollapsed"
      :on-toggle="() => (isSidebarCollapsed = !isSidebarCollapsed)"
    />

    <div class="flex flex-1 flex-col overflow-hidden">
      <Header />

      <main class="flex-1 overflow-y-auto p-6">
        <div class="mx-auto max-w-7xl">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import Sidebar from '@/components/dashboard/Sidebar.vue'
import Header from '@/components/dashboard/Header.vue'

const isSidebarCollapsed = ref(false)
</script>
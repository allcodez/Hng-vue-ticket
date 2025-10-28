<script setup lang="ts">
import { Toaster } from 'vue-sonner'
</script>

<template>
  <div id="app">
    <RouterView />
    <Toaster position="top-right" />
  </div>
</template>
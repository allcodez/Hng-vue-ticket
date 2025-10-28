<template>
  <div class="flex min-h-screen px-[12px] py-[12px] text-black">
    <div class="flex flex-col w-full lg:w-[55%]">
      <SignupForm />
    </div>

    <div
      class="hidden lg:block lg:w-[45%] rounded-2xl"
      :style="{
        backgroundImage: `url('/login-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'left'
      }"
    />
  </div>
</template>

<script setup lang="ts">
import SignupForm from '@/components/form/SignupForm.vue'
</script>

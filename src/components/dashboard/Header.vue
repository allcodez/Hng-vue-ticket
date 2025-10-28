<template>
  <header class="flex h-16 items-center justify-between border-b bg-card px-6">
    <div>
      <h2 class="font-syne text-lg font-semibold">Welcome back!</h2>
      <p class="text-sm text-muted-foreground">
        {{ userData?.fullname || userData?.email || 'User' }}
      </p>
    </div>

    <div class="flex items-center gap-4">
      <button class="relative p-2 hover:bg-accent rounded-md">
        <Bell class="h-5 w-5" />
        <span class="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
      </button>

      <Menu as="div" class="relative">
        <MenuButton class="p-2 hover:bg-accent rounded-full">
          <User class="h-5 w-5" />
        </MenuButton>

        <transition
          enter-active-class="transition duration-100 ease-out"
          enter-from-class="transform scale-95 opacity-0"
          enter-to-class="transform scale-100 opacity-100"
          leave-active-class="transition duration-75 ease-in"
          leave-from-class="transform scale-100 opacity-100"
          leave-to-class="transform scale-95 opacity-0"
        >
          <MenuItems
            class="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
          >
            <div class="p-1">
              <div class="px-4 py-2 text-sm font-semibold">My Account</div>
              <div class="border-t my-1"></div>
              <MenuItem v-slot="{ active }">
                <button
                  :class="[
                    active ? 'bg-accent' : '',
                    'w-full text-left px-4 py-2 text-sm rounded-md'
                  ]"
                  @click="router.push('/dashboard/settings')"
                >
                  Settings
                </button>
              </MenuItem>
              <MenuItem v-slot="{ active }">
                <button
                  :class="[
                    active ? 'bg-red-50' : '',
                    'w-full text-left px-4 py-2 text-sm text-red-600 rounded-md'
                  ]"
                  @click="handleLogout"
                >
                  Logout
                </button>
              </MenuItem>
            </div>
          </MenuItems>
        </transition>
      </Menu>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'sonner'
import { Bell, User } from 'lucide-vue-next'
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'

const router = useRouter()

const session = localStorage.getItem('ticketapp_session')
const userData = computed(() => session ? JSON.parse(session) : null)

const handleLogout = () => {
  localStorage.removeItem('ticketapp_session')
  toast.success('Logged out successfully')
  setTimeout(() => {
    router.push('/auth/login')
  }, 1000)
}
</script>
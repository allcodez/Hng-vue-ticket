<template>
  <aside
    :class="cn(
      'relative flex flex-col border-r bg-card transition-all duration-300',
      isCollapsed ? 'w-16' : 'w-64'
    )"
  >
    <div class="flex h-16 items-center border-b px-4">
      <RouterLink v-if="!isCollapsed" to="/dashboard" class="font-syne text-xl font-bold">
        TicketApp
      </RouterLink>
      <RouterLink v-else to="/dashboard" class="font-syne text-xl font-bold">
        T
      </RouterLink>
    </div>

    <button
      class="absolute -right-3 top-20 z-10 h-6 w-6 rounded-full border bg-background shadow-md hover:bg-accent"
      @click="onToggle"
    >
      <ChevronRight v-if="isCollapsed" class="h-4 w-4 mx-auto" />
      <ChevronLeft v-else class="h-4 w-4 mx-auto" />
    </button>

    <nav class="flex-1 space-y-2 p-4">
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        :class="cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 transition-colors',
          route.path === item.path
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
        )"
      >
        <component :is="item.icon" class="h-5 w-5 flex-shrink-0" />
        <span v-if="!isCollapsed" class="font-syne font-medium">{{ item.title }}</span>
      </RouterLink>
    </nav>

    <div class="border-t p-4">
      <button
        :class="cn(
          'w-full flex items-center gap-3 text-muted-foreground hover:text-destructive px-3 py-2 rounded-lg hover:bg-accent transition-colors',
          isCollapsed && 'justify-center'
        )"
        @click="handleLogout"
      >
        <LogOut class="h-5 w-5" />
        <span v-if="!isCollapsed" class="font-syne font-medium">Logout</span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Ticket,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next'

interface Props {
  isCollapsed: boolean
  onToggle: () => void
}

defineProps<Props>()

const route = useRoute()
const router = useRouter()

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard'
  },
  {
    title: 'Tickets',
    icon: Ticket,
    path: '/dashboard/tickets'
  },
  {
    title: 'Settings',
    icon: Settings,
    path: '/dashboard/settings'
  }
]

const handleLogout = () => {
  localStorage.removeItem('ticketapp_session')
  toast.success('Logged out successfully')
  setTimeout(() => {
    router.push('/auth/login')
  }, 1000)
}
</script>
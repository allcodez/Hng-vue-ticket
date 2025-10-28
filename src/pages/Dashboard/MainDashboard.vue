<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-syne text-3xl font-bold">Dashboard</h1>
        <p class="text-muted-foreground">Overview of your ticket management</p>
      </div>
      <Button @click="goToTickets" class="font-syne">Manage Tickets</Button>
    </div>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card v-for="stat in statsCards" :key="stat.title" class="rounded-[18px] shadow-md">
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="font-syne text-sm font-medium">{{ stat.title }}</CardTitle>
          <component :is="stat.icon" class="h-5 w-5" :class="stat.color" />
        </CardHeader>
        <CardContent>
          <div class="font-syne text-3xl font-bold">{{ stat.value }}</div>
        </CardContent>
      </Card>
    </div>

    <div>
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-syne text-2xl font-bold">Tickets Board</h2>
        <Button variant="outline" size="sm" class="font-syne" @click="goToTickets">View All</Button>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <div v-for="column in kanbanColumns" :key="column.id" class="space-y-3">
          <div class="flex items-center justify-between rounded-lg bg-muted p-3">
            <div class="flex items-center gap-2">
              <component :is="column.icon" class="h-4 w-4" />
              <span class="font-syne text-sm font-semibold uppercase tracking-wide">{{ column.title }}</span>
            </div>
            <Badge variant="secondary" :class="`${column.badgeColor} text-white`">{{ columnTicketsCount(column.status) }}</Badge>
          </div>

          <div class="space-y-3">
            <Card v-if="columnTickets(column.status).length === 0" class="rounded-[15px] border-dashed">
              <CardContent class="flex flex-col items-center justify-center py-8 text-center">
                <p class="text-sm text-muted-foreground">No tickets</p>
              </CardContent>
            </Card>

            <Card v-for="ticket in columnTickets(column.status)" :key="ticket.id" class="cursor-pointer rounded-[18px] shadow-md transition-shadow hover:shadow-lg" @click="editingTicket = ticket">
              <CardContent class="space-y-3">
                <h3 class="font-syne text-lg font-bold leading-tight">{{ ticket.title }}</h3>

                <p v-if="ticket.description" class="line-clamp-3 text-sm text-muted-foreground">{{ ticket.description }}</p>

                <div class="flex items-center justify-between pt-2">
                  <div v-if="ticket.priority" class="flex items-center gap-1">
                    <Flag class="h-4 w-4" :class="getPriorityColor(ticket.priority)" />
                    <span :class="`text-sm font-medium capitalize ${getPriorityColor(ticket.priority)}`">{{ ticket.priority }}</span>
                  </div>

                  <div class="flex items-center gap-1 text-muted-foreground">
                    <Calendar class="h-4 w-4" />
                    <span class="text-xs">{{ formatDate(ticket.createdAt) }}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button variant="ghost" class="w-full justify-start gap-2 rounded-[15px] border-dashed text-muted-foreground hover:border-solid hover:text-foreground" @click="goToTickets">
              <Plus class="h-4 w-4" />
              <span class="font-syne text-sm">Add Ticket</span>
            </Button>
          </div>
        </div>
      </div>
    </div>

    <EditTicketDialog
      v-if="editingTicket"
      :open="!!editingTicket"
      :ticket="editingTicket"
      @update:open="val => { if (!val) editingTicket = null }"
      @updateTicket="handleUpdateTicket"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Ticket as TicketIcon, CheckCircle2, Clock, AlertCircle, Plus, Calendar, Flag } from 'lucide-vue-next'
import type { TicketType } from '@/types'
import { getCurrentUserId, getUserTickets, saveUserTickets } from '@/utils/ticketStorage'
import EditTicketDialog from '@/components/tickets/EditTicketDialog.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Badge from '@/components/ui/badge/Badge.vue'

const router = useRouter()
const tickets = ref<TicketType[]>([])
const editingTicket = ref<TicketType | null>(null)

const loadTickets = () => {
  const userId = getCurrentUserId()
  if (!userId) return
  const parsedTickets: TicketType[] = getUserTickets(userId)
  tickets.value = parsedTickets
}

onMounted(() => {
  loadTickets()
})

const handleUpdateTicket = (updatedTicket: TicketType) => {
  const userId = getCurrentUserId()
  if (!userId) return
  const updated = tickets.value.map(t => t.id === updatedTicket.id ? updatedTicket : t)
  saveUserTickets(userId, updated)
  tickets.value = updated
  editingTicket.value = null
}

// Compute stats dynamically based on tickets
const stats = computed(() => ({
  total: tickets.value.length,
  open: tickets.value.filter(t => t.status === 'open').length,
  in_progress: tickets.value.filter(t => t.status === 'in_progress').length,
  closed: tickets.value.filter(t => t.status === 'closed').length
}))

// Make statsCards a computed property so it updates when stats change
const statsCards = computed(() => [
  { title: 'Total Tickets', value: stats.value.total, icon: TicketIcon, color: 'text-blue-500' },
  { title: 'Open Tickets', value: stats.value.open, icon: AlertCircle, color: 'text-green-500' },
  { title: 'In Progress', value: stats.value.in_progress, icon: Clock, color: 'text-amber-500' },
  { title: 'Closed Tickets', value: stats.value.closed, icon: CheckCircle2, color: 'text-gray-500' }
])

const kanbanColumns = [
  { id: 'open', title: 'Open', status: 'open', icon: AlertCircle, color: 'bg-green-100 text-green-700', badgeColor: 'bg-green-500' },
  { id: 'in_progress', title: 'IN PROGRESS', status: 'in_progress', icon: Clock, color: 'bg-[#fe9a00] text-white', badgeColor: 'bg-[#fe9a00]' },
  { id: 'closed', title: 'Closed', status: 'closed', icon: CheckCircle2, color: 'bg-gray-100 text-gray-700', badgeColor: 'bg-gray-500' }
]

const getPriorityColor = (priority?: string) => {
  switch (priority) {
    case 'high': return 'text-red-500'
    case 'medium': return 'text-amber-500'
    case 'low': return 'text-blue-500'
    default: return 'text-gray-500'
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const columnTickets = (status: string) => tickets.value.filter(t => t.status === status)
const columnTicketsCount = (status: string) => columnTickets(status).length
const goToTickets = () => router.push('/dashboard/tickets')
</script>
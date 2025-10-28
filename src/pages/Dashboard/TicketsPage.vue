<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-syne text-3xl font-bold">Tickets</h1>
        <p class="text-muted-foreground">Manage and track all your tickets</p>
      </div>
      <Button @click="isCreateOpen = true" class="gap-2 font-syne rounded-[15px]">
        <Plus class="h-5 w-5" />
        Create Ticket
      </Button>
    </div>

    <div class="flex flex-col gap-4 sm:flex-row">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tickets..."
          v-model="searchQuery"
          class="pl-10 rounded-[15px]"
        />
      </div>

      <Select v-model="statusFilter">
          <SelectTrigger class="w-full sm:w-[180px] rounded-[15px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="open">Open</SelectItem>
          <SelectItem value="in_progress">In Progress</SelectItem>
          <SelectItem value="closed">Closed</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <div v-if="filteredTickets.length === 0" class="flex flex-col items-center justify-center rounded-[18px] border-2 border-dashed py-12">
      <p class="mb-4 text-center text-muted-foreground">
        {{ tickets.length === 0 ? "No tickets yet. Create your first ticket!" : "No tickets match your filters." }}
      </p>

      <Button v-if="tickets.length === 0" @click="isCreateOpen = true" variant="outline" class="gap-2 rounded-[15px]">
        <Plus class="h-5 w-5" />
        Create First Ticket
      </Button>
    </div>

    <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <TicketCard
        v-for="ticket in filteredTickets"
        :key="ticket.id"
        :ticket="ticket"
        @edit="onEditTicket"
        @delete="onDeleteTicket"
      />
    </div>

    <CreateTicketDialog
      :open="isCreateOpen"
      @update:open="isCreateOpen = $event"
      @createTicket="handleCreateTicket"
    />

    <EditTicketDialog
      v-if="editingTicket"
      :open="!!editingTicket"
      :ticket="editingTicket"
      @update:open="val => { if (!val) editingTicket = null }"
      @updateTicket="handleUpdateTicket"
    />

    <DeleteTicketDialog
      v-if="deletingTicket"
      :open="!!deletingTicket"
      :ticket="deletingTicket"
      @update:open="val => { if (!val) deletingTicket = null }"
      @deleteTicket="handleDeleteTicket"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
// import Button from '@/components/ui/Button.vue'
import { Plus, Search } from 'lucide-vue-next'
// import Input from '@/components/ui/Input.vue'
// import Select from '@/components/ui/Select.vue'
// import SelectTrigger from '@/components/ui/SelectTrigger.vue'
// import SelectValue from '@/components/ui/SelectValue.vue'
// import SelectContent from '@/components/ui/SelectContent.vue'
// import SelectItem from '@/components/ui/SelectItem.vue'
// import TicketCard from '@/components/ticket/TicketCard.vue'
// import CreateTicketDialog from '@/components/ticket/CreateTicketDialog.vue'
// import EditTicketDialog from '@/components/ticket/EditTicketDialog.vue'
// import DeleteTicketDialog from '@/components/ticket/DeleteTicketDialog.vue'
import type { TicketType as Ticket } from '@/types'
// import { getCurrentUserId, getUserTickets, saveUserTickets } from '@/utils/ticket-storage'
import { toast } from 'sonner' // replace if you use a different toast lib
import { getCurrentUserId, getUserTickets, saveUserTickets } from '@/utils/ticketStorage'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import CreateTicketDialog from '@/components/tickets/CreateTicketDialog.vue'
import TicketCard from '@/components/tickets/TicketCard.vue'
import EditTicketDialog from '@/components/tickets/EditTicketDialog.vue'
import DeleteTicketDialog from '@/components/tickets/DeleteTicketDialog.vue'

const tickets = ref<Ticket[]>([])
const searchQuery = ref('')
const statusFilter = ref<string>('all')
const isCreateOpen = ref(false)
let editingTicket = ref<Ticket | null>(null)
let deletingTicket = ref<Ticket | null>(null)

const loadTickets = () => {
  const userId = getCurrentUserId()
  if (!userId) return
  const parsedTickets: Ticket[] = getUserTickets(userId)
  tickets.value = parsedTickets
}

onMounted(() => {
  loadTickets()
})

const filteredTickets = computed<Ticket[]>(() => {
  let filtered = [...tickets.value]

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    filtered = filtered.filter(ticket =>
      ticket.title.toLowerCase().includes(q) ||
      ticket.description?.toLowerCase().includes(q)
    )
  }

  if (statusFilter.value !== 'all') {
    filtered = filtered.filter(ticket => ticket.status === statusFilter.value)
  }

  return filtered
})

const handleCreateTicket = (newTicket: Ticket) => {
  const userId = getCurrentUserId()
  if (!userId) {
    toast.error('Session expired', { description: 'Please log in again' })
    return
  }
  const updated = [...tickets.value, newTicket]
  saveUserTickets(userId, updated)
  tickets.value = updated
  isCreateOpen.value = false
}

const handleUpdateTicket = (updatedTicket: Ticket) => {
  const userId = getCurrentUserId()
  if (!userId) return
  const updated = tickets.value.map(t => t.id === updatedTicket.id ? updatedTicket : t)
  saveUserTickets(userId, updated)
  tickets.value = updated
  editingTicket.value = null
}

const handleDeleteTicket = (ticketId: string) => {
  const userId = getCurrentUserId()
  if (!userId) return
  const updated = tickets.value.filter(t => t.id !== ticketId)
  saveUserTickets(userId, updated)
  tickets.value = updated
  deletingTicket.value = null
}

const onEditTicket = (ticket: Ticket) => {
  editingTicket.value = ticket
}
const onDeleteTicket = (ticket: Ticket) => {
  deletingTicket.value = ticket
}
</script>

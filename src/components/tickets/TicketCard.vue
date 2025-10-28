<script setup lang="ts">
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { TicketType as Ticket } from '@/types'
import { Edit, Trash2, Calendar, Flag } from 'lucide-vue-next'

interface Props {
  ticket: Ticket
}

const props = defineProps<Props>()

// Fix: Add the ticket parameter to the emit types
const emit = defineEmits<{
  edit: [ticket: Ticket]
  delete: [ticket: Ticket]
}>()

const getStatusColor = (status: string) => {
  switch (status) {
    case 'open':
      return 'bg-green-100 text-green-700 border-green-200'
    case 'in_progress':
      return 'bg-amber-100 text-amber-700 border-amber-200'
    case 'closed':
      return 'bg-gray-100 text-gray-700 border-gray-200'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

const getPriorityColor = (priority?: string) => {
  switch (priority) {
    case 'high':
      return 'text-red-500'
    case 'medium':
      return 'text-amber-500'
    case 'low':
      return 'text-blue-500'
    default:
      return 'text-gray-500'
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
</script>

<template>
  <Card class="rounded-[18px] shadow-md transition-shadow hover:shadow-lg">
    <CardHeader class="pb-3">
      <div class="flex items-start justify-between">
        <Badge :class="`${getStatusColor(ticket.status)} border font-syne`">
          {{ ticket.status.replace('_', ' ').toUpperCase() }}
        </Badge>
        <div class="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            class="h-8 w-8"
            @click="emit('edit', ticket)"
          >
            <Edit class="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            class="h-8 w-8 text-destructive hover:text-destructive"
            @click="emit('delete', ticket)"
          >
            <Trash2 class="h-4 w-4" />
          </Button>
        </div>
      </div>
    </CardHeader>
    <CardContent class="space-y-3">
      <h3 class="font-syne text-lg font-bold leading-tight">
        {{ ticket.title }}
      </h3>

      <p v-if="ticket.description" class="line-clamp-3 text-sm text-muted-foreground">
        {{ ticket.description }}
      </p>

      <div class="flex items-center justify-between pt-2">
        <div v-if="ticket.priority" class="flex items-center gap-1">
          <Flag :class="`h-4 w-4 ${getPriorityColor(ticket.priority)}`" />
          <span :class="`text-sm font-medium capitalize ${getPriorityColor(ticket.priority)}`">
            {{ ticket.priority }}
          </span>
        </div>

        <div class="flex items-center gap-1 text-muted-foreground">
          <Calendar class="h-4 w-4" />
          <span class="text-xs">{{ formatDate(ticket.createdAt) }}</span>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
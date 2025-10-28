<script setup lang="ts">
import type { TicketType as Ticket } from '@/types'
import { toast } from 'vue-sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface Props {
  open: boolean
  ticket: Ticket
}

const emit = defineEmits<{
  'update:open': [value: boolean]
  deleteTicket: [ticketId: string]
}>()

const handleDelete = () => {
  try {
    emit('deleteTicket', props.ticket.id)
    toast.success('Ticket deleted successfully!')
  } catch (error) {
    toast.error('Failed to delete ticket', {
      description: 'Please try again',
    })
  }
}

const handleOpenChange = (value: boolean) => {
  emit('update:open', value)
}

const props = defineProps<Props>()
</script>

<template>
  <AlertDialog :open="open" @update:open="handleOpenChange">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle class="font-syne text-xl">
          Delete Ticket
        </AlertDialogTitle>
        <AlertDialogDescription>
          Are you sure you want to delete <strong>"{{ ticket.title }}"</strong>?
          This action cannot be undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel class="rounded-[15px]">Cancel</AlertDialogCancel>
        <AlertDialogAction
          @click="handleDelete"
          class="rounded-[15px] bg-destructive text-destructive-foreground hover:bg-destructive/90"
        >
          Delete
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
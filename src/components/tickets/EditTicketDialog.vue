<script setup lang="ts">
import { watch } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { TicketSchema } from '@/schema/ticket'
import type { TicketType as Ticket } from '@/types'
import { toast } from 'vue-sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface Props {
  open: boolean
  ticket: Ticket
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:open': [value: boolean]
  updateTicket: [ticket: Ticket]
}>()

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(TicketSchema),
  initialValues: {
    title: props.ticket.title,
    status: props.ticket.status,
    description: props.ticket.description || '',
    priority: props.ticket.priority || 'medium',
  },
})

// Watch for ticket changes and reset form
watch(
  () => props.ticket,
  (newTicket) => {
    resetForm({
      values: {
        title: newTicket.title,
        status: newTicket.status,
        description: newTicket.description || '',
        priority: newTicket.priority || 'medium',
      },
    })
  }
)

const onSubmit = handleSubmit((data) => {
  try {
    const updatedTicket: Ticket = {
      ...props.ticket,
      ...data,
      updatedAt: new Date().toISOString(),
    }

    emit('updateTicket', updatedTicket)
    toast.success('Ticket updated successfully!')
  } catch (error) {
    toast.error('Failed to update ticket', {
      description: 'Please try again',
    })
  }
})

const handleOpenChange = (value: boolean) => {
  emit('update:open', value)
}
</script>

<template>
  <Dialog :open="open" @update:open="handleOpenChange">
    <DialogContent class="sm:max-w-[525px]">
      <DialogHeader>
        <DialogTitle class="font-syne text-2xl">Edit Ticket</DialogTitle>
        <DialogDescription>
          Update the ticket details. Fields marked with * are required.
        </DialogDescription>
      </DialogHeader>

      <form @submit="onSubmit" class="space-y-4">
        <FormField v-slot="{ componentField }" name="title">
          <FormItem>
            <FormLabel class="font-syne">Title *</FormLabel>
            <FormControl>
              <Input
                placeholder="Enter ticket title"
                class="rounded-[15px]"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="status">
          <FormItem>
            <FormLabel class="font-syne">Status *</FormLabel>
            <Select v-bind="componentField">
              <FormControl class="w-[unset]">
                <SelectTrigger class="rounded-[15px]">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="priority">
          <FormItem>
            <FormLabel class="font-syne">Priority</FormLabel>
            <Select v-bind="componentField">
              <FormControl class="w-[unset]">
                <SelectTrigger class="rounded-[15px]">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="description">
          <FormItem>
            <FormLabel class="font-syne">Description</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Enter ticket description"
                class="min-h-[100px] rounded-[15px]"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <div class="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            @click="handleOpenChange(false)"
            class="rounded-[15px]"
          >
            Cancel
          </Button>
          <Button type="submit" class="rounded-[15px] font-syne">
            Update Ticket
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>
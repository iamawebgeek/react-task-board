import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import * as React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import {
  Button,
  Input,
  Textarea,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '~/components/UI'

import {
  deleteTaskComments,
  restoreTaskComments,
  taskComments,
} from '../Comment'
import { deleteTask, restoreTask, selectedTaskStore, updateTask } from './store'

type TaskFormData = {
  title: string
  description: string
}

export const TaskEditForm: React.FC = () => {
  const [selectedTask, setSelectedTask] = useAtom(selectedTaskStore)
  const setTask = useSetAtom(updateTask)
  const handleDeleteTask = useSetAtom(deleteTask)
  const handleRestoreTask = useSetAtom(restoreTask)
  const handleDeleteTaskComments = useSetAtom(deleteTaskComments)
  const handleRestoreTaskComments = useSetAtom(restoreTaskComments)
  const comments = useAtomValue(taskComments(selectedTask.id))

  const form = useForm<TaskFormData>({
    defaultValues: {
      title: selectedTask?.title || '',
      description: selectedTask?.description || '',
    },
  })

  const handleDeleteTaskWithUndo = React.useCallback(() => {
    if (!selectedTask) return

    const taskCommentsList = Object.values(comments)
    const deletedComments = handleDeleteTaskComments(selectedTask.id)
    const deletedTask = handleDeleteTask(selectedTask.id)

    setSelectedTask(null)

    toast.success(`Task "${selectedTask.title}" deleted`, {
      description:
        taskCommentsList.length > 0
          ? `${taskCommentsList.length} comment(s) were also deleted`
          : undefined,
      action: {
        label: 'Undo',
        onClick: () => {
          if (deletedTask) {
            handleRestoreTask(deletedTask)
          }

          if (deletedComments && deletedComments.length > 0) {
            handleRestoreTaskComments(deletedComments)
          }

          toast.success(`Task "${selectedTask.title}" restored`)
        },
      },
      duration: 5000,
    })
  }, [
    selectedTask,
    comments,
    handleDeleteTaskComments,
    handleDeleteTask,
    setSelectedTask,
    handleRestoreTask,
    handleRestoreTaskComments,
  ])

  const onSubmit = (data: TaskFormData) => {
    if (selectedTask) {
      setTask({
        id: selectedTask.id,
        title: data.title,
        description: data.description,
      })
      setSelectedTask(null)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          rules={{
            required: 'Title is required',
            minLength: {
              value: 1,
              message: 'Title must be at least 1 character',
            },
            maxLength: {
              value: 100,
              message: 'Title must be less than 100 characters',
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter task title..."
                  className="w-80 max-w-full"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          rules={{
            maxLength: {
              value: 500,
              message: 'Description must be less than 500 characters',
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="What's the task about..."
                  className="md:w-120 max-w-full h-20 resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2 pt-4">
          <Button
            type="button"
            variant="destructive"
            onClick={handleDeleteTaskWithUndo}
            className="ml-auto"
          >
            Delete Task
          </Button>
          <Button type="submit">Save and close</Button>
        </div>
      </form>
    </Form>
  )
}

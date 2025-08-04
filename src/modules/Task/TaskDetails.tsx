import { useAtomValue, useSetAtom } from 'jotai'
import * as React from 'react'

import {
  Dialog,
  DialogContent,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '~/components/UI'

import { CommentsList, taskComments } from '../Comment'
import { selectedTaskIdStore, selectedTaskStore } from './store'
import { TaskEditForm } from './TaskEditForm'

export const TaskDetails: React.FC = () => {
  const selectedTask = useAtomValue(selectedTaskStore)
  const setSelectedTaskId = useSetAtom(selectedTaskIdStore)
  const comments = useAtomValue(taskComments(selectedTask?.id || ''))

  const handleClose = () => {
    setSelectedTaskId(null)
  }

  if (selectedTask === null) return null

  return (
    <Dialog open={true} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        className="w-150 max-w-full max-h-full p-4"
        showCloseButton={false}
      >
        <Tabs defaultValue="details" className="w-full">
          <div className="flex justify-between">
            <div></div>
            <div>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="comments">
                  Comments ({comments.length})
                </TabsTrigger>
              </TabsList>
            </div>
            <button
              className="size-8 text-neutral-500 cursor-pointer hover:scale-125 flex items-center justify-center"
              onClick={handleClose}
            >
              <svg
                className="size-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <TabsContent value="details" className="mt-4">
            <TaskEditForm />
          </TabsContent>

          <TabsContent value="comments" className="mt-4">
            <CommentsList taskId={selectedTask.id} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

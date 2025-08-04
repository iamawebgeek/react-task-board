import { useAtomValue } from 'jotai'
import * as React from 'react'

import { taskComments } from '../Comment'
import { ChatBubbleIcon } from '../Icons'
import { TaskContainer } from './TaskContainer'
import { TaskDragHandle } from './TaskDragHandle'

import type { TaskAtom } from './store'

export const Task: React.FC<{ task: TaskAtom }> = React.memo(({ task }) => {
  const comments = useAtomValue(taskComments(task.id))

  return (
    <TaskContainer task={task}>
      <TaskDragHandle task={task} />
      <div className="flex flex-col gap-1">
        <h3 className="font-medium">{task.title}</h3>
        <p className="flex text-neutral-600 items-center">
          {comments.length > 0 && (
            <>
              <ChatBubbleIcon className="size-4 inline mr-1" />{' '}
              {comments.length}
            </>
          )}
        </p>
      </div>
    </TaskContainer>
  )
})

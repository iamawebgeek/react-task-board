import { useSortable } from '@dnd-kit/sortable'
import * as React from 'react'

import { ReorderItemType } from '../Board'
import { DragIcon } from '../Icons'

import type { TaskAtom } from './store'

export type TaskDragHandleProps = {
  task: TaskAtom
}

export const TaskDragHandle: React.FC<TaskDragHandleProps> = ({ task }) => {
  const { attributes, listeners } = useSortable({
    id: task.id,
    data: {
      type: ReorderItemType.Task,
      task,
    },
  })
  return (
    <div
      className="cursor-grab visible md:invisible group-hover:visible flex items-center justify-center -m-1 p-1"
      {...listeners}
      {...attributes}
    >
      <DragIcon className="size-5" />
    </div>
  )
}

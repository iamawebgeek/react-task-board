import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import cx from 'classnames'
import { useSetAtom } from 'jotai'
import * as React from 'react'

import { ReorderItemType } from '../Board'
import { selectedTaskIdStore, type TaskAtom } from './store'

export type TaskContainerProps = {
  task: TaskAtom
  children: React.ReactNode
}

export const TaskContainer: React.FC<TaskContainerProps> = ({
  task,
  children,
}) => {
  const { setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: ReorderItemType.Task,
      task,
    },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  const setSelectedTaskId = useSetAtom(selectedTaskIdStore)
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cx(
        'group @container flex bg-white p-3 pl-1 rounded-lg cursor-pointer border-2 border-zinc-200 hover:border-sky-500 hover:bg-sky-100',
        isDragging && 'opacity-50',
      )}
      onClick={() => setSelectedTaskId(task.id)}
    >
      {children}
    </div>
  )
}

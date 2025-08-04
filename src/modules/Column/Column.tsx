import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useAtomValue } from 'jotai'
import * as React from 'react'

import { columnTasks, Task } from '../Task'
import { AddTaskPlaceholder } from './AddTaskPlaceholder'
import { ColumnContainer } from './ColumnContainer'
import { ColumnDragHandle } from './ColumnDragHandle'
import { ColumnRemoveButton } from './ColumnRemoveButton'
import { ColumnTitle } from './ColumnTitle'

import type { ColumnAtom } from './store.ts'

interface TasksColumnProps {
  column: ColumnAtom
}

export const Column: React.FC<TasksColumnProps> = React.memo(({ column }) => {
  const tasks = useAtomValue(columnTasks(column.id))

  return (
    <div className="flex-1 max-w-fit h-full">
      <ColumnContainer column={column}>
        <div className="flex gap-2">
          <ColumnDragHandle column={column} />
          <ColumnTitle column={column} />
          <ColumnRemoveButton column={column} />
        </div>
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </SortableContext>

        <AddTaskPlaceholder column={column} />
      </ColumnContainer>
    </div>
  )
})

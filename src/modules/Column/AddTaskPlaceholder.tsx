import { useSetAtom } from 'jotai'
import * as React from 'react'

import { PlusIcon } from '../Icons'
import { addTaskToColumn, selectedTaskIdStore } from '../Task'

import type { ColumnAtom } from './store'

export type AddTaskPlaceholderProps = {
  column: ColumnAtom
}

export const AddTaskPlaceholder: React.FC<AddTaskPlaceholderProps> = ({
  column,
}) => {
  const addTask = useSetAtom(addTaskToColumn)
  const setSelectedId = useSetAtom(selectedTaskIdStore)
  const handleAddTaskClick = React.useCallback(() => {
    const task = addTask(column.id)
    setSelectedId(task.id)
  }, [addTask, column.id, setSelectedId])

  return (
    <div
      className="rounded-lg w-full py-2 pl-3 flex items-center gap-2 cursor-pointer hover:bg-slate-300 font-medium text-neutral-600"
      onClick={handleAddTaskClick}
    >
      <PlusIcon />

      <p className="italic">New task...</p>
    </div>
  )
}

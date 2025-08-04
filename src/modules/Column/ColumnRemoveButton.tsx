import { useAtomValue, useSetAtom } from 'jotai'
import * as React from 'react'
import { toast } from 'sonner'

import { RemoveIcon } from '../Icons'
import { columnTasks, removeColumnTasks, restoreTasks } from '../Task'
import { type ColumnAtom, removeColumn, restoreColumn } from './store'

export type ColumnRemoveButtonProps = {
  column: ColumnAtom
}

export const ColumnRemoveButton: React.FC<ColumnRemoveButtonProps> = ({
  column,
}) => {
  const tasks = useAtomValue(columnTasks(column.id))
  const handleColumnRemove = useSetAtom(removeColumn)
  const handleRestoreColumn = useSetAtom(restoreColumn)
  const handleRemoveColumnTasks = useSetAtom(removeColumnTasks)
  const handleRestoreTasks = useSetAtom(restoreTasks)

  const handleRemoveColumn = React.useCallback(() => {
    handleColumnRemove(column.id)
    handleRemoveColumnTasks(column.id)

    toast.success(`Column "${column.title}" removed`, {
      description:
        tasks.length > 0
          ? `${tasks.length} task(s) were also removed`
          : undefined,
      action: {
        label: 'Undo',
        onClick: () => {
          handleRestoreColumn(column)

          if (tasks.length > 0) {
            handleRestoreTasks(tasks)
          }
        },
      },
      duration: 5000,
    })
  }, [
    column,
    tasks,
    handleColumnRemove,
    handleRemoveColumnTasks,
    handleRestoreColumn,
    handleRestoreTasks,
  ])
  return (
    <RemoveIcon
      className="size-6 cursor-pointer text-zinc-400 hover:scale-125"
      onClick={handleRemoveColumn}
    />
  )
}

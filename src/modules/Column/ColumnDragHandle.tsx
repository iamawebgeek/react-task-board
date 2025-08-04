import { useSortable } from '@dnd-kit/sortable'
import * as React from 'react'

import { ReorderItemType } from '../Board'
import { DragIcon } from '../Icons'

import type { ColumnAtom } from './store'

export type ColumnDragHandleProps = {
  column: ColumnAtom
}

export const ColumnDragHandle: React.FC<ColumnDragHandleProps> = ({
  column,
}) => {
  const { attributes, listeners } = useSortable({
    id: column.id,
    data: {
      type: ReorderItemType.Column,
      column,
    },
  })
  return (
    <div
      className="cursor-grab flex items-center justify-center -m-1 p-1"
      {...listeners}
      {...attributes}
    >
      <DragIcon className="size-5" />
    </div>
  )
}

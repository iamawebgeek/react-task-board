import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import * as React from 'react'

import { ColumnCard } from '~/components/UI'

import { ReorderItemType } from '../Board'

import type { ColumnAtom } from './store'

export type ColumnContainerProps = {
  column: ColumnAtom
  children: React.ReactNode
}

export const ColumnContainer: React.FC<ColumnContainerProps> = ({
  column,
  children,
}) => {
  const { setNodeRef, transform, transition, isDragging } = useSortable({
    id: column.id,
    data: {
      type: ReorderItemType.Column,
      column,
    },
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <ColumnCard
      ref={setNodeRef}
      style={style}
      className={isDragging ? 'opacity-50' : ''}
    >
      {children}
    </ColumnCard>
  )
}

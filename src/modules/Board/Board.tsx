import {
  closestCenter,
  type CollisionDetection,
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
  KeyboardSensor,
  MeasuringStrategy,
  MouseSensor,
  pointerWithin,
  rectIntersection,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  horizontalListSortingStrategy,
  SortableContext,
} from '@dnd-kit/sortable'
import { useAtomValue, useSetAtom } from 'jotai'
import * as React from 'react'

import { ReorderItemType } from './consts'
import {
  PlaceholderColumn,
  Column,
  reorderColumns,
  columnsListStore,
} from '../Column'
import {
  moveTaskToColumn,
  reorderTasks,
  Task,
  TaskDetails,
  tasksAtom,
} from '../Task'

export const Board: React.FC = () => {
  const columns = useAtomValue(columnsListStore)
  const tasks = useAtomValue(tasksAtom)
  const moveTask = useSetAtom(moveTaskToColumn)
  const reorderTasksAction = useSetAtom(reorderTasks)
  const reorderColumnsAction = useSetAtom(reorderColumns)

  const [dndState, setDndState] = React.useState<{
    type: ReorderItemType
    id: string
  } | null>(null)

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor),
  )

  const handleDragStart = ({ active }: DragStartEvent) => {
    const activeData = active.data.current

    setDndState({ type: activeData?.type, id: active.id as string })
  }

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over || active.id === over.id) return

    const activeData = active.data.current
    const overData = over.data.current

    if (
      activeData?.type === ReorderItemType.Task &&
      overData?.type === ReorderItemType.Column
    ) {
      const activeTask = tasks[active.id as string]
      const targetColumnId = over.id as string

      if (activeTask && activeTask.columnId !== targetColumnId) {
        moveTask({
          taskId: active.id as string,
          targetColumnId,
        })
      }
    }
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setDndState(null)

    if (!over || active.id === over.id) {
      return
    }

    const activeData = active.data.current
    const overData = over.data.current

    if (
      activeData?.type === ReorderItemType.Column &&
      overData?.type === ReorderItemType.Column
    ) {
      reorderColumnsAction({
        activeId: active.id as string,
        overId: over.id as string,
      })
      return
    }

    if (activeData?.type === ReorderItemType.Task) {
      if (
        overData?.type === ReorderItemType.Task &&
        activeData.task.columnId === overData.task.columnId
      ) {
        reorderTasksAction({
          activeId: active.id as string,
          overId: over.id as string,
        })
      } else if (overData?.type === ReorderItemType.Column) {
        moveTask({
          taskId: active.id as string,
          targetColumnId: over.id as string,
        })
      } else if (overData?.type === ReorderItemType.Task) {
        moveTask({
          taskId: active.id as string,
          targetColumnId: overData.task.columnId,
        })
      }
    }
  }

  const collisionDetectionStrategy = (
    args: Parameters<CollisionDetection>[0],
  ) => {
    if (dndState?.type === ReorderItemType.Column) {
      return closestCenter(args)
    }

    const pointerIntersections = pointerWithin(args)
    return pointerIntersections.length > 0
      ? pointerIntersections
      : rectIntersection(args)
  }

  return (
    <>
      <TaskDetails />
      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetectionStrategy}
        measuring={{
          droppable: {
            strategy: MeasuringStrategy.Always,
          },
        }}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setDndState(null)}
      >
        <div className="w-full p-4 gap-4 flex flex-1 items-start overflow-x-auto scroll-smooth">
          <SortableContext
            items={columns.map((col) => col.id)}
            strategy={horizontalListSortingStrategy}
          >
            {columns.map((column) => (
              <Column column={column} key={column.id} />
            ))}
          </SortableContext>
          <PlaceholderColumn />
        </div>

        <DragOverlay>
          {dndState !== null &&
            (dndState.type === ReorderItemType.Task ? (
              <Task task={tasks[dndState.id]} />
            ) : (
              <Column column={columns.find((c) => c.id === dndState.id)!} />
            ))}
        </DragOverlay>
      </DndContext>
    </>
  )
}

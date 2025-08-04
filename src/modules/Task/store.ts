import { atom } from 'jotai'
import { atomFamily, atomWithStorage } from 'jotai/utils'
import { nanoid } from 'nanoid'

export type TaskAtom = {
  id: string
  columnId: string
  title: string
  description: string
  order: number
}

export const tasksAtom = atomWithStorage<Record<string, TaskAtom>>('tasks', {})

export const addTaskToColumn = atom(null, (get, set, columnId: string) => {
  const id = nanoid()
  const tasks = get(tasksAtom)
  const columnTasksList = Object.values(tasks).filter(
    (t) => t.columnId === columnId,
  )
  const maxOrder =
    columnTasksList.length > 0
      ? Math.max(...columnTasksList.map((t) => t.order))
      : -1

  const newTask: TaskAtom = {
    id,
    columnId,
    title: 'Task title',
    description: '',
    order: maxOrder + 1,
  }

  set(tasksAtom, {
    ...tasks,
    [id]: newTask,
  })
  return newTask
})

export const updateTask = atom(
  null,
  (get, set, task: Partial<TaskAtom> & { id: string }) => {
    const tasks = get(tasksAtom)
    set(tasksAtom, {
      ...tasks,
      [task.id]: { ...tasks[task.id], ...task },
    })
  },
)

export const deleteTask = atom(null, (get, set, taskId: string) => {
  const tasks = get(tasksAtom)
  const { [taskId]: deletedTask, ...remainingTasks } = tasks
  set(tasksAtom, remainingTasks)
  return deletedTask
})

export const restoreTask = atom(null, (get, set, task: TaskAtom) => {
  const tasks = get(tasksAtom)
  set(tasksAtom, { ...tasks, [task.id]: task })
})

export const columnTasks = atomFamily((columnId: string) =>
  atom((get) =>
    Object.values(get(tasksAtom))
      .filter((Task) => Task.columnId === columnId)
      .sort((a, b) => a.order - b.order),
  ),
)

export const moveTaskToColumn = atom(
  null,
  (
    get,
    set,
    { taskId, targetColumnId }: { taskId: string; targetColumnId: string },
  ) => {
    const tasks = get(tasksAtom)
    const targetColumnTasks = Object.values(tasks)
      .filter((t) => t.columnId === targetColumnId)
      .sort((a, b) => a.order - b.order)

    const newOrder =
      targetColumnTasks.length > 0
        ? Math.max(...targetColumnTasks.map((t) => t.order)) + 1
        : 0

    set(tasksAtom, {
      ...tasks,
      [taskId]: {
        ...tasks[taskId],
        columnId: targetColumnId,
        order: newOrder,
      },
    })
  },
)

export const reorderTasks = atom(
  null,
  (get, set, { activeId, overId }: { activeId: string; overId: string }) => {
    const tasks = get(tasksAtom)
    const activeTask = tasks[activeId]
    const overTask = tasks[overId]

    if (!activeTask || !overTask || activeTask.columnId !== overTask.columnId) {
      return
    }

    const columnTasks = Object.values(tasks)
      .filter((t) => t.columnId === activeTask.columnId)
      .sort((a, b) => a.order - b.order)

    const activeIndex = columnTasks.findIndex((t) => t.id === activeId)
    const overIndex = columnTasks.findIndex((t) => t.id === overId)

    if (activeIndex === overIndex) return

    const reorderedTasks = [...columnTasks]
    const [removed] = reorderedTasks.splice(activeIndex, 1)
    reorderedTasks.splice(overIndex, 0, removed)

    const updatedTasks = { ...tasks }
    reorderedTasks.forEach((Task, index) => {
      updatedTasks[Task.id] = {
        ...updatedTasks[Task.id],
        order: index,
      }
    })

    set(tasksAtom, updatedTasks)
  },
)

export const removeColumnTasks = atom(null, (get, set, columnId: string) => {
  const tasks = { ...get(tasksAtom) }
  for (const taskId in tasks) {
    if (Object.hasOwn(tasks, taskId) && tasks[taskId].columnId === columnId) {
      delete tasks[taskId]
    }
  }
  set(tasksAtom, tasks)
})

export const restoreTasks = atom(
  null,
  (get, set, tasksToRestore: TaskAtom[]) => {
    const tasks = get(tasksAtom)
    const restored = { ...tasks }
    tasksToRestore.forEach((task) => {
      restored[task.id] = task
    })
    set(tasksAtom, restored)
  },
)

export const selectedTaskIdStore = atom<string | null>(null)
export const selectedTaskStore = atom(
  (get) => {
    const id = get(selectedTaskIdStore)
    return get(tasksAtom)[id ?? ''] ?? null
  },
  (_get, set, update: TaskAtom | null) => {
    set(selectedTaskIdStore, update?.id ?? null)
  },
)

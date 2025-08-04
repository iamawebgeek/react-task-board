import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'
import { nanoid } from 'nanoid'

export type ColumnAtom = {
  id: string
  title: string
  order: number
}

const defaultColumns: ColumnAtom[] = [
  { id: nanoid(), title: 'To Do', order: 0 },
  { id: nanoid(), title: 'In Progress', order: 1 },
  { id: nanoid(), title: 'Done', order: 2 },
]

export const columnsAtom = atomWithStorage(
  'columns',
  defaultColumns.reduce(
    (obj, col) => ({ ...obj, [col.id]: col }),
    {} as Record<string, ColumnAtom>,
  ),
)

export const columnsListStore = atom((get) =>
  Object.values(get(columnsAtom)).sort((a, b) => a.order - b.order),
)

export const addColumn = atom(null, (get, set) => {
  const columns = get(columnsAtom)
  const maxOrder = Math.max(...Object.values(columns).map((c) => c.order), -1)
  const newColumn: ColumnAtom = {
    id: nanoid(),
    title: `Column #${Object.keys(columns).length + 1}`,
    order: maxOrder + 1,
  }
  set(columnsAtom, {
    ...columns,
    [newColumn.id]: newColumn,
  })
  return newColumn
})

export const updateColumn = atom(
  null,
  (get, set, column: Partial<ColumnAtom> & Pick<ColumnAtom, 'id'>) => {
    const columns = get(columnsAtom)
    set(columnsAtom, {
      ...columns,
      [column.id]: { ...columns[column.id], ...column },
    })
  },
)

export const removeColumn = atom(null, (get, set, id: string) => {
  const columnsMap = { ...get(columnsAtom) }
  delete columnsMap[id]
  set(columnsAtom, columnsMap)
})

export const restoreColumn = atom(null, (get, set, column: ColumnAtom) => {
  const columns = get(columnsAtom)
  set(columnsAtom, { ...columns, [column.id]: column })
})

export const reorderColumns = atom(
  null,
  (get, set, { activeId, overId }: { activeId: string; overId: string }) => {
    const columns = get(columnsAtom)
    const columnsList = Object.values(columns).sort((a, b) => a.order - b.order)

    const activeIndex = columnsList.findIndex((c) => c.id === activeId)
    const overIndex = columnsList.findIndex((c) => c.id === overId)

    if (activeIndex === overIndex) return

    const reorderedColumns = [...columnsList]
    const [removed] = reorderedColumns.splice(activeIndex, 1)
    reorderedColumns.splice(overIndex, 0, removed)

    const updatedColumns = { ...columns }
    reorderedColumns.forEach((column, index) => {
      updatedColumns[column.id] = {
        ...updatedColumns[column.id],
        order: index,
      }
    })

    set(columnsAtom, updatedColumns)
  },
)

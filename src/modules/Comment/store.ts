import { atom } from 'jotai'
import { atomFamily, atomWithStorage } from 'jotai/utils'
import { nanoid } from 'nanoid'

export type CommentAtom = {
  id: string
  text: string
  parentId: string | null
  taskId: string
  createdAt: Date
}

const commentStorage = {
  getItem: (key: string): Record<string, CommentAtom> => {
    try {
      const stored = localStorage.getItem(key)
      if (!stored) return {}

      const parsed = JSON.parse(stored)
      const deserialized: Record<string, CommentAtom> = {}

      for (const [commentKey, comment] of Object.entries(parsed)) {
        if (comment && typeof comment === 'object' && 'createdAt' in comment) {
          deserialized[commentKey] = {
            ...comment,
            createdAt: new Date(comment.createdAt as string),
          } as CommentAtom
        }
      }

      return deserialized
    } catch {
      return {}
    }
  },

  setItem: (key: string, value: Record<string, CommentAtom>): void => {
    const serialized: Record<
      string,
      Omit<CommentAtom, 'createdAt'> & { createdAt: string }
    > = {}

    for (const [commentKey, comment] of Object.entries(value)) {
      serialized[commentKey] = {
        ...comment,
        createdAt: comment.createdAt.toISOString(),
      }
    }

    localStorage.setItem(key, JSON.stringify(serialized))
  },

  removeItem: (key: string): void => {
    localStorage.removeItem(key)
  },
}

export const commentsStore = atomWithStorage<Record<string, CommentAtom>>(
  'comments',
  {},
  commentStorage,
)

export const addComment = atom(
  null,
  (
    get,
    set,
    {
      text,
      taskId,
      parentId = null,
    }: { text: string; taskId: string; parentId?: string | null },
  ) => {
    const comments = get(commentsStore)
    const newComment: CommentAtom = {
      id: nanoid(),
      text,
      taskId,
      parentId,
      createdAt: new Date(),
    }
    set(commentsStore, { ...comments, [newComment.id]: newComment })
  },
)

export const deleteComment = atom(null, (get, set, commentId: string) => {
  const comments = get(commentsStore)
  const { [commentId]: deletedComment, ...remainingComments } = comments
  set(commentsStore, remainingComments)
  return deletedComment
})

export const updateComment = atom(
  null,
  (get, set, { commentId, text }: { commentId: string; text: string }) => {
    const comments = get(commentsStore)
    const comment = comments[commentId]
    if (comment) {
      set(commentsStore, {
        ...comments,
        [commentId]: {
          ...comment,
          text: text.trim(),
        },
      })
    }
  },
)

export const deleteTaskComments = atom(null, (get, set, taskId: string) => {
  const comments = get(commentsStore)
  const deletedComments: CommentAtom[] = []
  const filteredComments: Record<string, CommentAtom> = {}

  Object.entries(comments).forEach(([id, comment]) => {
    if (comment.taskId === taskId) {
      deletedComments.push(comment)
    } else {
      filteredComments[id] = comment
    }
  })

  set(commentsStore, filteredComments)
  return deletedComments
})

export const restoreTaskComments = atom(
  null,
  (get, set, comments: CommentAtom[]) => {
    const currentComments = get(commentsStore)
    const restored = { ...currentComments }
    comments.forEach((comment) => {
      restored[comment.id] = comment
    })
    set(commentsStore, restored)
  },
)

export const taskComments = atomFamily((taskId: string) =>
  atom((get) =>
    Object.values(get(commentsStore)).filter(
      (comment) => comment.taskId === taskId && comment.parentId === null,
    ),
  ),
)

export const replies = atomFamily((parentId: string) =>
  atom((get) =>
    Object.values(get(commentsStore)).filter(
      (comment) => comment.parentId === parentId,
    ),
  ),
)

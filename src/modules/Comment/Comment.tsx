import { useSetAtom } from 'jotai'
import * as React from 'react'
import { toast } from 'sonner'

import { EditIcon, RemoveIcon } from '../Icons'
import { deleteComment, updateComment } from './store'

import type { CommentAtom } from './store'

export const Comment: React.FC<{ comment: CommentAtom }> = ({ comment }) => {
  const setDeleteComment = useSetAtom(deleteComment)
  const setUpdateComment = useSetAtom(updateComment)
  const [isEditing, setIsEditing] = React.useState(false)
  const [editText, setEditText] = React.useState(comment.text)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this comment?')) {
      setDeleteComment(comment.id)
      toast.success('Comment deleted successfully!')
    }
  }

  const handleEdit = () => {
    setIsEditing(true)
    setEditText(comment.text)
  }

  const handleSave = () => {
    if (editText.trim() && editText.trim() !== comment.text) {
      setUpdateComment({ commentId: comment.id, text: editText })
      toast.success('Comment updated successfully!')
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditText(comment.text)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  React.useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus()
      textareaRef.current.select()
    }
  }, [isEditing])

  if (isEditing) {
    return (
      <div className="bg-white p-3 rounded border border-neutral-200">
        <textarea
          ref={textareaRef}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full text-sm text-gray-800 border-none outline-none resize-none bg-transparent"
          rows={Math.max(2, editText.split('\n').length)}
          placeholder="Edit your comment..."
        />
        <div className="flex gap-2 mt-2">
          <button
            onClick={handleSave}
            disabled={!editText.trim() || editText.trim() === comment.text}
            className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            className="px-3 py-1 text-xs bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white p-3 rounded border border-neutral-200 relative group">
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
        <button
          onClick={handleEdit}
          className="p-1 hover:bg-blue-50 rounded text-blue-500 hover:text-blue-700"
          title="Edit comment"
        >
          <EditIcon className="w-4 h-4" />
        </button>
        <button
          onClick={handleDelete}
          className="p-1 hover:bg-red-50 rounded text-red-500 hover:text-red-700"
          title="Delete comment"
        >
          <RemoveIcon className="w-4 h-4" />
        </button>
      </div>
      <p className="text-sm text-gray-800 pr-16">{comment.text}</p>
      <p className="text-xs text-gray-500 mt-2">
        {comment.createdAt.toLocaleDateString()} at{' '}
        {comment.createdAt.toLocaleTimeString()}
      </p>
    </div>
  )
}

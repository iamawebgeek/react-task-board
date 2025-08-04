import { useAtomValue, useSetAtom } from 'jotai'
import * as React from 'react'

import { Button, Textarea } from '~/components/UI'

import { Comment } from './Comment'
import { addComment, taskComments } from './store'

export type CommentsListProps = {
  taskId: string
}

export const CommentsList: React.FC<CommentsListProps> = ({ taskId }) => {
  const comments = useAtomValue(taskComments(taskId))
  const setAddComment = useSetAtom(addComment)
  const [newCommentText, setNewCommentText] = React.useState('')
  const handleAddComment = () => {
    if (newCommentText.trim()) {
      setAddComment({
        text: newCommentText.trim(),
        taskId,
      })
      setNewCommentText('')
    }
  }
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Add a comment</label>
        <div className="flex gap-2">
          <Textarea
            className="flex-1 rounded p-2 border resize-none"
            value={newCommentText}
            onChange={(event) => setNewCommentText(event.target.value)}
            placeholder="Write a comment..."
            rows={2}
          />
          <Button
            onClick={handleAddComment}
            disabled={!newCommentText.trim()}
            className="self-end"
          >
            Add
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No comments yet. Be the first to add one!
          </p>
        ) : (
          <>
            <label className="text-sm font-medium">
              Comments ({comments.length})
            </label>
            <div className="max-h-96 overflow-y-auto space-y-3">
              {comments
                .sort(
                  (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
                )
                .map((comment) => (
                  <Comment key={comment.id} comment={comment} />
                ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

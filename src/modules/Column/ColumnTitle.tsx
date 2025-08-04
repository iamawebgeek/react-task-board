import { useSetAtom } from 'jotai'
import * as React from 'react'

import { type ColumnAtom, updateColumn } from './store'

export type ColumnTitleProps = { column: ColumnAtom }

export const ColumnTitle: React.FC<ColumnTitleProps> = ({ column }) => {
  const onTitleChange = useSetAtom(updateColumn)
  const titleRef = React.useRef<HTMLHeadingElement | null>(null)
  React.useEffect(() => {
    const titleElement = titleRef.current
    if (titleElement) {
      const handleTitleChange = (e: FocusEvent) => {
        onTitleChange({
          id: column.id,
          title: (e.target as HTMLHeadingElement).innerText,
        })
      }
      titleElement.addEventListener('focusout', handleTitleChange)
      return () =>
        titleElement.removeEventListener('focusout', handleTitleChange)
    }
  }, [column, onTitleChange])

  return (
    <h1
      ref={titleRef}
      className="pl-1 flex-1 text-lg hover:underline focus:no-underline"
      contentEditable="plaintext-only"
    >
      {column.title}
    </h1>
  )
}

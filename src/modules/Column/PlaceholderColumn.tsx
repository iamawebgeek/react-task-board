import { useSetAtom } from 'jotai'
import * as React from 'react'

import { ColumnCard, TextButton } from '~/components/UI'

import { PlusIcon } from '../Icons'
import { addColumn } from './store'

export const PlaceholderColumn: React.FC = () => {
  const handleClick = useSetAtom(addColumn)
  return (
    <ColumnCard>
      <TextButton
        onClick={handleClick}
        className="w-full font-medium text-neutral-600"
      >
        <PlusIcon />
        <p className="text-neutral-500 text-xl text-uppercase">Add column</p>
      </TextButton>
    </ColumnCard>
  )
}

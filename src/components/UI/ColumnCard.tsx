import cx from 'classnames'
import * as React from 'react'

export type ColumnCardProps = React.RefAttributes<HTMLDivElement> &
  React.HTMLAttributes<HTMLDivElement>

export const ColumnCard: React.FC<ColumnCardProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      {...props}
      className={cx(
        'rounded-md w-80 shadow-lg p-4 flex flex-col shrink-0 gap-3 bg-slate-200',
        className,
      )}
    >
      {children}
    </div>
  )
}

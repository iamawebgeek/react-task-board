import cx from 'classnames'
import * as React from 'react'

export type TextButtonProps = React.RefAttributes<HTMLButtonElement> &
  React.ButtonHTMLAttributes<HTMLButtonElement>

export const TextButton: React.FC<TextButtonProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={cx(
        'rounded-lg py-2 pl-3 flex items-center gap-2 cursor-pointer hover:bg-slate-300',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

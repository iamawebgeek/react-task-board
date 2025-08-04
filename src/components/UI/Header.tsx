import * as React from 'react'

export type HeaderProps = {
  children: React.ReactNode
}

export const Header: React.FC<HeaderProps> = ({ children }) => {
  return (
    <div className="header py-4 pl-8 bg-slate-200/50 flex">
      <h1 className="text-2xl text-neutral-700 font-medium">{children}</h1>
    </div>
  )
}

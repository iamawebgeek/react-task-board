import * as React from 'react'
import { Toaster } from 'sonner'

import { Header } from './components/UI'
import { Board } from './modules'

export const App: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-slate-400">
      <Header>Kanban</Header>
      <Board />
      <Toaster position="bottom-right" expand={false} richColors closeButton />
    </div>
  )
}

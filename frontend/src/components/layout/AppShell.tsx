// page bg + gaps + grid
import type { ReactNode } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh min-h-0 flex-col gap-3 bg-page p-3 sm:gap-4 sm:p-4 xl:p-6">
      <Header />
      <div className="flex min-h-0 flex-1 gap-3 sm:gap-4">
        <Sidebar />
        <main className="relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-canvas sm:rounded-3xl">
          {children}
        </main>
      </div>
    </div>
  )
}
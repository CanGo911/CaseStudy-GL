import Sidebar from './Sidebar'

export function AppShell({ role, children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-s0">
      <Sidebar role={role} />
      <main className="flex-1 overflow-y-auto scrollbar-thin">{children}</main>
    </div>
  )
}

export function PageHeader({ title, sub, action }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-s3 sticky top-0 z-10 glass">
      <div>
        <h1 className="text-md font-semibold text-t1">{title}</h1>
        {sub && <p className="text-xs text-t3 mt-0.5">{sub}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

import { useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Code2,
  PlusCircle,
  TrendingUp,
  Trophy,
  FolderKanban,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Flame
} from 'lucide-react'

function Sidebar({
  mobileOpen = false,
  onClose = () => {},
  collapsed = false,
  onToggleCollapse = () => {}
}) {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Practice Problems', path: '/practice', icon: Code2 },
    { name: 'Add Problem', path: '/add-problem', icon: PlusCircle },
    { name: 'My Progress', path: '/progress', icon: TrendingUp },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { name: 'Problem Manager', path: '/problems', icon: FolderKanban },
    { name: 'AI Chat', path: '/ai-chat', icon: Sparkles }
  ]

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen, onClose])

  const renderNavLinks = (isMobile = false) => (
    <ul className="flex flex-col gap-1">
      {menuItems.map((item) => {
        const Icon = item.icon
        return (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end
              onClick={() => {
                if (isMobile) onClose()
              }}
              title={!isMobile && collapsed ? item.name : undefined}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                  !isMobile && collapsed ? 'justify-center px-2' : ''
                } ${
                  isActive
                    ? 'bg-emerald-500/12 text-emerald-300 border border-emerald-500/25'
                    : 'text-zinc-400 border border-transparent hover:bg-white/[0.04] hover:text-zinc-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'text-emerald-400'
                        : 'text-zinc-500 group-hover:text-zinc-200'
                    }`}
                  />
                  {(isMobile || !collapsed) && (
                    <span className="truncate">{item.name}</span>
                  )}
                  {(isMobile || !collapsed) && item.path === '/ai-chat' && (
                    <span className="ml-auto rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                      AI
                    </span>
                  )}
                </>
              )}
            </NavLink>
          </li>
        )
      })}
    </ul>
  )

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Over Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/[0.08] bg-[#0d0f13] p-4 transition-transform duration-200 ease-out md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 font-bold text-xs">
              CQ
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-100">Menu</h2>
              <p className="text-[11px] text-zinc-500">Developer Workspace</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto">{renderNavLinks(true)}</nav>

        <div className="mt-4 rounded-lg border border-white/[0.07] bg-[#12151b] p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-lime-300">
            <Flame className="h-4 w-4 text-lime-400" />
            <span>12-Day Streak Active</span>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            2 more problems to hit today&apos;s coding goal.
          </p>
          <Link
            to="/practice"
            onClick={onClose}
            className="mt-3 block w-full rounded-md border border-emerald-500/30 bg-emerald-500/10 py-1.5 text-center text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
          >
            Continue Practice
          </Link>
        </div>
      </aside>

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden md:flex md:flex-col md:shrink-0 border-r border-white/[0.08] bg-[#0d0f13] transition-all duration-200 ${
          collapsed ? 'md:w-[72px]' : 'md:w-60'
        }`}
        aria-label="Sidebar Navigation"
      >
        <div className="sticky top-15 flex h-[calc(100vh-3.75rem)] flex-col p-3">
          <div
            className={`mb-3 flex items-center ${
              collapsed ? 'justify-center' : 'justify-between px-1.5'
            }`}
          >
            {!collapsed && (
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Menu
              </h2>
            )}

            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100 transition-colors"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto pr-0.5">
            {renderNavLinks(false)}
          </nav>

          {!collapsed && (
            <div className="mt-4 rounded-lg border border-white/[0.07] bg-[#12151b] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-lime-300">
                <Flame className="h-4 w-4 text-lime-400" />
                <span>Daily Goal: 4 / 6</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-2/3 rounded-full bg-emerald-400" />
              </div>
              <p className="mt-2 text-[11px] text-zinc-400">
                Stay consistent to climb the global leaderboard.
              </p>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}

export default Sidebar

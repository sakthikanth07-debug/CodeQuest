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
    <ul className="flex flex-col gap-1.5">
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
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  !isMobile && collapsed ? 'justify-center px-2' : ''
                } ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600/20 via-indigo-600/15 to-violet-600/15 text-white border border-blue-500/30 shadow-sm shadow-blue-500/10'
                    : 'text-slate-400 border border-transparent hover:bg-slate-800/70 hover:text-slate-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-blue-400'
                        : 'text-slate-400 group-hover:text-blue-400'
                    }`}
                  />
                  {(isMobile || !collapsed) && (
                    <span className="truncate">{item.name}</span>
                  )}
                  {(isMobile || !collapsed) && item.path === '/ai-chat' && (
                    <span className="ml-auto rounded-md bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-violet-300 border border-violet-500/25">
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
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Over Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800/80 bg-[#080d1a] p-4 transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 text-white font-bold text-sm">
              CQ
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Menu</h2>
              <p className="text-[11px] text-slate-400">Developer Workspace</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto">{renderNavLinks(true)}</nav>

        <div className="mt-4 rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900 to-slate-900/60 p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Flame className="h-4 w-4 text-amber-400" />
            <span>12-Day Streak Active</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            2 more problems to hit today&apos;s coding goal.
          </p>
          <Link
            to="/practice"
            onClick={onClose}
            className="mt-3 block w-full rounded-lg bg-blue-600/20 py-1.5 text-center text-xs font-semibold text-blue-300 border border-blue-500/30 hover:bg-blue-600/30 transition-colors"
          >
            Continue Practice
          </Link>
        </div>
      </aside>

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden md:flex md:flex-col md:shrink-0 border-r border-slate-800/80 bg-[#080d1a] transition-all duration-300 ${
          collapsed ? 'md:w-[76px]' : 'md:w-64'
        }`}
        aria-label="Sidebar Navigation"
      >
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col p-3.5">
          <div
            className={`mb-4 flex items-center ${
              collapsed ? 'justify-center' : 'justify-between px-1'
            }`}
          >
            {!collapsed && (
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Menu
              </h2>
            )}

            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-400 hover:border-slate-700 hover:text-white transition-colors"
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
            <div className="mt-4 rounded-xl border border-slate-800/80 bg-gradient-to-br from-blue-950/35 via-slate-900/90 to-violet-950/35 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <Flame className="h-4 w-4 text-amber-400" />
                <span>Daily Goal: 4 / 6</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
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

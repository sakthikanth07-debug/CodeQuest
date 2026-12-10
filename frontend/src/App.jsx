import { useState } from 'react'
import {
  Routes,
  Route,
  Navigate,
  Outlet
} from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import AIChat from './pages/AIChat'

import PracticeProblems from './components/PracticeProblems'
import AddProblem from './components/AddProblem'
import MyProgress from './components/MyProgress'
import Leaderboard from './components/LeaderBoard'
import Students from './components/CodingChallenges'
import ProblemManager from './components/ProblemManager'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

function Layout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-[#090a0d] text-zinc-100 overflow-x-hidden">
      <Navbar
        mobileOpen={mobileSidebarOpen}
        onMenuToggle={() => setMobileSidebarOpen((prev) => !prev)}
      />

      <div className="flex flex-1 min-w-0">
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        />

        <div className="relative flex flex-1 flex-col min-w-0 bg-grid-pattern">
          <main className="relative z-10 flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-7xl">
              <Outlet />
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Default page */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Authentication pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard and application pages */}
      <Route path="/" element={<Layout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="practice" element={<PracticeProblems />} />
        <Route path="add-problem" element={<AddProblem />} />
        <Route path="progress" element={<MyProgress />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="students" element={<Students />} />
        <Route path="problems" element={<ProblemManager />} />
        <Route path="ai-chat" element={<AIChat />} />
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App

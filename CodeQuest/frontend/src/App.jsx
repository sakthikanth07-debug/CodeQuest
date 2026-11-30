import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

import PracticeProblems from './components/PracticeProblems'
import AddProblem from './components/AddProblem'
import MyProgress from './components/MyProgress'
import Leaderboard from './components/Leaderboard'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import { Routes, Route ,Navigate,Outlet } from 'react-router-dom'
import Students from './components/CodingChallenges'
import ProblemManager from './components/ProblemManager'

function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex flex-col md:flex-row">
        <Sidebar />

        <main className="flex-1 min-w-0 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="practice" element={<PracticeProblems />} />
        <Route path="add-problem" element={<AddProblem />} />
        <Route path="progress" element={<MyProgress />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="students" element={<Students />} />
        <Route path="problems" element={<ProblemManager />} />
      </Route>
    </Routes>
  )
}

export default App
import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Flame,
  Zap,
  Target,
  TrendingUp,
  Award,
  CalendarDays
} from 'lucide-react'
import { getProfile } from '../services/ProblemApi'

const difficultyBreakdown = [
  {
    label: 'Easy',
    solved: 68,
    total: 80,
    percent: 85,
    barClass: 'bg-emerald-500',
    badgeClass: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30'
  },
  {
    label: 'Medium',
    solved: 44,
    total: 80,
    percent: 55,
    barClass: 'bg-amber-500',
    badgeClass: 'text-amber-300 bg-amber-500/15 border-amber-500/30'
  },
  {
    label: 'Hard',
    solved: 16,
    total: 50,
    percent: 32,
    barClass: 'bg-rose-500',
    badgeClass: 'text-rose-300 bg-rose-500/15 border-rose-500/30'
  }
]

const weeklyTrend = [
  { day: 'Mon', solved: 3, target: 6 },
  { day: 'Tue', solved: 5, target: 6 },
  { day: 'Wed', solved: 2, target: 6 },
  { day: 'Thu', solved: 6, target: 6 },
  { day: 'Fri', solved: 4, target: 6 },
  { day: 'Sat', solved: 5, target: 6 },
  { day: 'Sun', solved: 4, target: 6 }
]

const streakDays = [
  1, 2, 3, 2, 4, 3, 2,
  0, 2, 3, 4, 3, 2, 3,
  2, 4, 3, 4, 4, 3, 4
]

const topicStats = [
  { topic: 'Arrays & Hashing', solved: 38, percent: 84 },
  { topic: 'Strings & Sliding Window', solved: 26, percent: 72 },
  { topic: 'Stack & Queue', solved: 24, percent: 68 },
  { topic: 'Trees & Graphs', solved: 22, percent: 55 },
  { topic: 'Dynamic Programming', solved: 18, percent: 42 }
]

function MyProgress() {
  const [student, setStudent] = useState(null)

  useEffect(() => {
    let active = true
    const loadProfile = async () => {
      try {
        const res = await getProfile()
        if (active) setStudent(res.student || res.user || res)
      } catch {
        if (active) setStudent(null)
      }
    }
    loadProfile()
    return () => {
      active = false
    }
  }, [])

  const heatColor = (level) => {
    if (level === 0) return 'bg-slate-800/80 border-slate-800'
    if (level === 1) return 'bg-blue-900/70 border-blue-800/60'
    if (level === 2) return 'bg-blue-700/80 border-blue-600/60'
    if (level === 3) return 'bg-indigo-500/90 border-indigo-400/60'
    return 'bg-violet-500 border-violet-400/70 shadow-sm shadow-violet-500/30'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Performance Analytics</span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            My Progress
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {student?.name
              ? `Detailed coding insights and streak analytics for ${student.name}.`
              : 'Track your coding consistency, difficulty distribution, and daily goals.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 self-start sm:self-auto">
          <Award className="h-4 w-4 text-amber-400" />
          <span>12-Day Active Streak</span>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-slate-400">Problems Solved</h2>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-blue-400 tabular-nums">128</p>
          <p className="mt-1 text-xs text-slate-400">61% of 210 core problem set</p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-slate-400">Current Streak</h2>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Flame className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-emerald-400 tabular-nums">12 Days</p>
          <p className="mt-1 text-xs text-slate-400">21 active coding days this month</p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-lg sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-slate-400">Total Points</h2>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
              <Zap className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-violet-400 tabular-nums">2450</p>
          <p className="mt-1 text-xs text-slate-400">Global Rank #842 • +180 pts this week</p>
        </div>
      </div>

      {/* Daily Coding Goal + Difficulty-wise Progress */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Daily Coding Goal */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-400" />
              Daily Coding Goal
            </h2>
            <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-0.5 text-xs font-semibold text-blue-300">
              67% Completed
            </span>
          </div>

          <p className="text-sm text-slate-300 mb-4">
            You have solved 4 out of 6 problems today.
          </p>

          <div className="bg-slate-800 h-4 rounded-full overflow-hidden p-0.5">
            <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 h-full w-2/3 rounded-full transition-all duration-500" />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>4 solved today</span>
            <span>2 remaining for daily badge</span>
          </div>

          {/* Streak Activity Heatmap */}
          <div className="mt-6 border-t border-slate-800/80 pt-5">
            <div className="flex items-center justify-between mb-3">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <CalendarDays className="h-3.5 w-3.5 text-violet-400" />
                21-Day Streak Visualization
              </span>
              <span className="text-[11px] text-slate-500">Less → More</span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {streakDays.map((lvl, idx) => (
                <div
                  key={idx}
                  title={`Day ${idx + 1}: ${lvl} problems`}
                  className={`h-7 rounded-lg border transition-transform hover:scale-105 ${heatColor(lvl)}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Difficulty-wise Progress */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-lg">
          <h2 className="text-lg font-bold text-white mb-1">
            Difficulty-wise Progress
          </h2>
          <p className="text-xs text-slate-400 mb-5">
            Distribution across Easy, Medium, and Hard challenges (128 total solved)
          </p>

          <div className="space-y-5">
            {difficultyBreakdown.map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${item.badgeClass}`}
                  >
                    {item.label}
                  </span>
                  <span className="font-semibold text-slate-200 tabular-nums">
                    {item.solved}{' '}
                    <span className="text-slate-500 font-normal">/ {item.total} ({item.percent}%)</span>
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    style={{ width: `${item.percent}%` }}
                    className={`h-full rounded-full ${item.barClass} transition-all duration-500`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart + Topic Mastery */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-lg">
          <h2 className="text-lg font-bold text-white mb-1">
            Weekly Activity Breakdown
          </h2>
          <p className="text-xs text-slate-400 mb-6">
            Daily solved count vs. 6-problem daily target
          </p>

          <div className="grid grid-cols-7 items-end gap-2 sm:gap-3 h-44">
            {weeklyTrend.map((item) => {
              const pct = Math.round((item.solved / item.target) * 100)
              return (
                <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-xs font-semibold text-slate-300 tabular-nums">
                    {item.solved}
                  </span>
                  <div className="w-full max-w-[38px] flex-1 flex items-end rounded-xl border border-slate-800 bg-slate-900/90 p-1">
                    <div
                      style={{ height: `${pct}%` }}
                      className="w-full rounded-lg bg-gradient-to-t from-blue-600 to-violet-500 transition-all duration-500"
                    />
                  </div>
                  <span className="text-xs text-slate-400">{item.day}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-lg">
          <h2 className="text-lg font-bold text-white mb-1">
            Topic Mastery
          </h2>
          <p className="text-xs text-slate-400 mb-5">
            Progress across core data structures and algorithms
          </p>

          <div className="space-y-4">
            {topicStats.map((item) => (
              <div key={item.topic}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-200">{item.topic}</span>
                  <span className="text-slate-400 tabular-nums">{item.solved} solved • {item.percent}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    style={{ width: `${item.percent}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyProgress

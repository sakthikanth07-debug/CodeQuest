import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Flame,
  Zap,
  Trophy,
  ArrowUpRight,
  Code2,
  PlusCircle,
  TrendingUp,
  Sparkles,
  Target,
  Clock,
  UserCheck,
  GraduationCap,
  ChevronRight
} from 'lucide-react'
import { getProfile } from '../services/ProblemApi'

const weeklyActivity = [
  { day: 'Mon', solved: 3, height: '50%' },
  { day: 'Tue', solved: 5, height: '83%' },
  { day: 'Wed', solved: 2, height: '33%' },
  { day: 'Thu', solved: 6, height: '100%' },
  { day: 'Fri', solved: 4, height: '67%' },
  { day: 'Sat', solved: 5, height: '83%' },
  { day: 'Sun', solved: 4, height: '67%' }
]

const recommendedPractice = [
  {
    id: 1,
    title: 'Two Sum',
    topic: 'Arrays',
    difficulty: 'Easy',
    points: '+20 pts',
    estTime: '15 min'
  },
  {
    id: 2,
    title: 'Valid Parentheses',
    topic: 'Stack',
    difficulty: 'Medium',
    points: '+40 pts',
    estTime: '25 min'
  },
  {
    id: 3,
    title: 'Longest Substring',
    topic: 'Strings',
    difficulty: 'Hard',
    points: '+80 pts',
    estTime: '40 min'
  }
]

const baseRecentActivity = [
  {
    id: 'act-1',
    title: 'Solved "Two Sum"',
    detail: 'Arrays • Optimal Hash Map approach',
    time: '2 hours ago',
    badge: 'Easy'
  },
  {
    id: 'act-2',
    title: 'Solved "Valid Parentheses"',
    detail: 'Stack • Passed all edge cases',
    time: 'Yesterday',
    badge: 'Medium'
  },
  {
    id: 'act-3',
    title: 'Reached 12-Day Coding Streak',
    detail: 'Consistency milestone unlocked',
    time: '2 days ago',
    badge: 'Streak'
  }
]

function Dashboard() {
  const [student, setStudent] = useState(null)
  const [savedProblems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('codequestProblems') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    let active = true
    const loadProfile = async () => {
      try {
        const response = await getProfile()
        if (active) {
          setStudent(response.student || response.user || response)
        }
      } catch {
        if (active) setStudent(null)
      }
    }
    loadProfile()
    return () => {
      active = false
    }
  }, [])

  const stats = [
    {
      label: 'Problems Solved',
      value: String(128 + savedProblems.length),
      subtext: savedProblems.length > 0 ? `+${savedProblems.length} added locally` : '+4 solved today',
      icon: CheckCircle2,
      accent: 'from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-blue-400',
      valueColor: 'text-blue-400'
    },
    {
      label: 'Current Streak',
      value: '12 Days',
      subtext: 'Personal best: 18 days',
      icon: Flame,
      accent: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400',
      valueColor: 'text-emerald-400'
    },
    {
      label: 'Total Points',
      value: '2450',
      subtext: 'Top 15% this week',
      icon: Zap,
      accent: 'from-violet-500/20 to-purple-500/10 border-violet-500/30 text-violet-400',
      valueColor: 'text-violet-400'
    },
    {
      label: 'Global Rank',
      value: '842',
      subtext: 'Climbed 24 spots',
      icon: Trophy,
      accent: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400',
      valueColor: 'text-amber-400'
    }
  ]

  const recentFeed = [
    ...savedProblems
      .slice(-2)
      .reverse()
      .map((item) => ({
        id: `local-${item.id}`,
        title: `Added "${item.title}"`,
        detail: `${item.topic} • Custom Practice Problem`,
        time: 'Recently added',
        badge: item.difficulty || 'Practice'
      })),
    ...baseRecentActivity
  ].slice(0, 4)

  const badgeStyle = (badge) => {
    if (badge === 'Easy') return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
    if (badge === 'Medium') return 'bg-amber-500/15 text-amber-300 border-amber-500/30'
    if (badge === 'Hard') return 'bg-rose-500/15 text-rose-300 border-rose-500/30'
    return 'bg-blue-500/15 text-blue-300 border-blue-500/30'
  }

  return (
    <div className="space-y-6">
      {/* Welcome Hero + Student Info */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900/95 via-[#0c1428] to-indigo-950/60 p-6 sm:p-8 shadow-xl">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-blue-500/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-52 w-52 rounded-full bg-violet-500/15 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Dashboard Overview
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Welcome back{student?.name ? `, ${student.name}` : ''}!
            </h1>

            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Welcome back! Keep learning and improving your coding skills. Track your momentum, solve daily challenges, and sharpen your DSA mastery.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/practice"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-violet-500 transition-all"
              >
                <Code2 className="h-4 w-4" />
                View Problems
              </Link>

              <Link
                to="/add-problem"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-all"
              >
                <PlusCircle className="h-4 w-4" />
                Add New Problem
              </Link>
            </div>
          </div>

          {/* Student Information Card */}
          <div className="w-full lg:w-80 shrink-0 rounded-2xl border border-slate-800/90 bg-slate-950/70 p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-lg font-bold text-white shadow-md">
                {student?.name?.charAt(0)?.toUpperCase() || 'S'}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  {student?.name || 'CodeQuest Student'}
                </p>
                <p className="truncate text-xs text-slate-400">
                  {student?.email || 'Sign in to sync profile'}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-800/80 pt-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-300">
                <GraduationCap className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span className="truncate">{student?.department || 'Computer Science'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <UserCheck className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                <span className="capitalize">{student?.role || 'student'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="group rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-5 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-700"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-slate-400">{stat.label}</h2>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border bg-gradient-to-br ${stat.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <p className={`mt-3 text-3xl font-extrabold tracking-tight tabular-nums ${stat.valueColor}`}>
                {stat.value}
              </p>

              <p className="mt-1.5 text-xs text-slate-400">{stat.subtext}</p>
            </div>
          )
        })}
      </section>

      {/* Daily Coding Goal + Progress Visualization */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Weekly Coding Activity Chart */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-400" />
                Progress Visualization
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Problems solved over the last 7 days
              </p>
            </div>

            <Link
              to="/progress"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              Full Analytics
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-7 items-end gap-2 sm:gap-4 h-44 pt-4">
            {weeklyActivity.map((item) => (
              <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[11px] font-semibold text-slate-300 tabular-nums">
                  {item.solved}
                </span>
                <div className="w-full max-w-[36px] flex-1 flex items-end rounded-xl bg-slate-900/90 p-1 border border-slate-800/80">
                  <div
                    style={{ height: item.height }}
                    className="w-full rounded-lg bg-gradient-to-t from-blue-600 via-indigo-500 to-violet-500 transition-all duration-500 hover:brightness-110"
                    title={`${item.day}: ${item.solved} solved`}
                  />
                </div>
                <span className="text-xs text-slate-400">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Coding Goal Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Target className="h-5 w-5 text-violet-400" />
                Daily Coding Goal
              </h2>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-300">
                67% Completed
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-400">
              You have solved <span className="font-semibold text-white">4 out of 6</span> problems today.
            </p>

            <div className="mt-5">
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 shadow-sm shadow-blue-500/40" />
              </div>
              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>0 solved</span>
                <span>Target: 6 problems</span>
              </div>
            </div>
          </div>

          {/* Difficulty Breakdown mini bars */}
          <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Topic Mastery Split
            </p>
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Easy</span>
                  <span className="tabular-nums text-emerald-400">68 / 80</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800">
                  <div className="h-full w-[85%] rounded-full bg-emerald-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Medium</span>
                  <span className="tabular-nums text-amber-400">44 / 80</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800">
                  <div className="h-full w-[55%] rounded-full bg-amber-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Hard</span>
                  <span className="tabular-nums text-rose-400">16 / 50</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800">
                  <div className="h-full w-[32%] rounded-full bg-rose-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Practice + Recent Activity */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recommended Coding Practice */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white">
                Recommended Coding Practice
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Handpicked problems tailored to your current streak
              </p>
            </div>

            <Link
              to="/practice"
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
            >
              Browse All
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {recommendedPractice.map((prob) => (
              <Link
                key={prob.id}
                to="/practice"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 hover:border-blue-500/40 hover:bg-slate-900 transition-all"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-semibold text-slate-100 group-hover:text-blue-300 transition-colors">
                      {prob.title}
                    </h3>
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${badgeStyle(prob.difficulty)}`}>
                      {prob.difficulty}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Topic: {prob.topic} • {prob.estTime}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="text-xs font-semibold text-violet-300">{prob.points}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-300 group-hover:border-blue-500/40 group-hover:text-white transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              Recent Activity
            </h2>
          </div>

          <div className="space-y-3">
            {recentFeed.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-800/70 bg-slate-900/50 p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-100">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-400">
                    {item.detail}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">{item.time}</p>
                </div>

                <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeStyle(item.badge)}`}>
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions / Navigation Shortcuts */}
      <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 shadow-lg">
        <h2 className="text-lg font-bold text-white mb-1">Quick Actions</h2>
        <p className="text-xs text-slate-400 mb-4">
          Jump directly to your most-used CodeQuest workspaces.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/practice"
            className="flex items-center gap-3 rounded-xl border border-blue-500/30 bg-blue-600/15 px-4 py-3 text-sm font-semibold text-blue-200 hover:bg-blue-600/25 transition-all"
          >
            <Code2 className="h-5 w-5 text-blue-400" />
            <span>View Problems</span>
          </Link>

          <Link
            to="/add-problem"
            className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-600/15 px-4 py-3 text-sm font-semibold text-emerald-200 hover:bg-emerald-600/25 transition-all"
          >
            <PlusCircle className="h-5 w-5 text-emerald-400" />
            <span>Add New Problem</span>
          </Link>

          <Link
            to="/leaderboard"
            className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-600/15 px-4 py-3 text-sm font-semibold text-amber-200 hover:bg-amber-600/25 transition-all"
          >
            <Trophy className="h-5 w-5 text-amber-400" />
            <span>Leaderboard</span>
          </Link>

          <Link
            to="/ai-chat"
            className="flex items-center gap-3 rounded-xl border border-violet-500/30 bg-violet-600/15 px-4 py-3 text-sm font-semibold text-violet-200 hover:bg-violet-600/25 transition-all"
          >
            <Sparkles className="h-5 w-5 text-violet-400" />
            <span>Ask AI Tutor</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Dashboard

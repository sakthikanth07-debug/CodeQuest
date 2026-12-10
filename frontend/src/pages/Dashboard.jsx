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
      accent: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
      valueColor: 'text-emerald-400'
    },
    {
      label: 'Current Streak',
      value: '12 Days',
      subtext: 'Personal best: 18 days',
      icon: Flame,
      accent: 'border-lime-500/25 bg-lime-500/10 text-lime-400',
      valueColor: 'text-lime-400'
    },
    {
      label: 'Total Points',
      value: '2450',
      subtext: 'Top 15% this week',
      icon: Zap,
      accent: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-400',
      valueColor: 'text-cyan-400'
    },
    {
      label: 'Global Rank',
      value: '842',
      subtext: 'Climbed 24 spots',
      icon: Trophy,
      accent: 'border-amber-500/25 bg-amber-500/10 text-amber-400',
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
    if (badge === 'Easy') return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
    if (badge === 'Medium') return 'bg-amber-500/10 text-amber-300 border-amber-500/25'
    if (badge === 'Hard') return 'bg-rose-500/10 text-rose-300 border-rose-500/25'
    return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
  }

  return (
    <div className="space-y-6">
      {/* Welcome Hero + Student Info */}
      <section className="relative overflow-hidden rounded-xl cq-surface p-6 sm:p-7">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Dashboard Overview
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
              Welcome back{student?.name ? `, ${student.name}` : ''}!
            </h1>

            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Welcome back! Keep learning and improving your coding skills. Track your momentum, solve daily challenges, and sharpen your DSA mastery.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/practice"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150"
              >
                <Code2 className="h-4 w-4" />
                View Problems
              </Link>

              <Link
                to="/add-problem"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800 hover:text-white transition-colors duration-150"
              >
                <PlusCircle className="h-4 w-4 text-emerald-400" />
                Add New Problem
              </Link>
            </div>
          </div>

          {/* Student Information Card */}
          <div className="w-full lg:w-80 shrink-0 rounded-lg border border-white/[0.07] bg-[#0d0f13] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-base font-bold text-emerald-300">
                {student?.name?.charAt(0)?.toUpperCase() || 'S'}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-100">
                  {student?.name || 'CodeQuest Student'}
                </p>
                <p className="truncate text-xs text-zinc-400">
                  {student?.email || 'Sign in to sync profile'}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-3 text-xs">
              <div className="flex items-center gap-1.5 text-zinc-300">
                <GraduationCap className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{student?.department || 'Computer Science'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <UserCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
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
              className="group rounded-xl cq-surface p-5 transition-colors duration-150 hover:border-zinc-700"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400">{stat.label}</h2>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border ${stat.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <p className={`mt-3 text-2xl font-semibold tracking-tight tabular-nums ${stat.valueColor}`}>
                {stat.value}
              </p>

              <p className="mt-1.5 text-xs text-zinc-400">{stat.subtext}</p>
            </div>
          )
        })}
      </section>

      {/* Daily Coding Goal + Progress Visualization */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Weekly Coding Activity Chart */}
        <div className="lg:col-span-7 rounded-xl cq-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                Progress Visualization
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Problems solved over the last 7 days
              </p>
            </div>

            <Link
              to="/progress"
              className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Full Analytics
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-7 items-end gap-2 sm:gap-4 h-44 pt-4">
            {weeklyActivity.map((item) => (
              <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[11px] font-semibold text-zinc-300 tabular-nums">
                  {item.solved}
                </span>
                <div className="w-full max-w-[34px] flex-1 flex items-end rounded-md bg-[#090a0d] p-1 border border-white/[0.06]">
                  <div
                    style={{ height: item.height }}
                    className="w-full rounded-sm bg-emerald-500/85 transition-all duration-300 hover:bg-emerald-400"
                    title={`${item.day}: ${item.solved} solved`}
                  />
                </div>
                <span className="text-xs text-zinc-400">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Coding Goal Card */}
        <div className="lg:col-span-5 rounded-xl cq-surface p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
                <Target className="h-4 w-4 text-cyan-400" />
                Daily Coding Goal
              </h2>
              <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-300">
                67% Completed
              </span>
            </div>

            <p className="mt-2 text-sm text-zinc-400">
              You have solved <span className="font-semibold text-zinc-100">4 out of 6</span> problems today.
            </p>

            <div className="mt-5">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-2/3 rounded-full bg-emerald-400" />
              </div>
              <div className="mt-2 flex justify-between text-xs text-zinc-500">
                <span>0 solved</span>
                <span>Target: 6 problems</span>
              </div>
            </div>
          </div>

          {/* Difficulty Breakdown mini bars */}
          <div className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Topic Mastery Split
            </p>
            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>Easy</span>
                  <span className="tabular-nums text-emerald-400">68 / 80</span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-800">
                  <div className="h-full w-[85%] rounded-full bg-emerald-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>Medium</span>
                  <span className="tabular-nums text-amber-400">44 / 80</span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-800">
                  <div className="h-full w-[55%] rounded-full bg-amber-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>Hard</span>
                  <span className="tabular-nums text-rose-400">16 / 50</span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-800">
                  <div className="h-full w-[32%] rounded-full bg-rose-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Practice + Recent Activity */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Recommended Coding Practice */}
        <div className="lg:col-span-7 rounded-xl cq-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-zinc-50">
                Recommended Coding Practice
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Handpicked problems tailored to your current streak
              </p>
            </div>

            <Link
              to="/practice"
              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 transition-colors"
            >
              Browse All
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-2.5">
            {recommendedPractice.map((prob) => (
              <Link
                key={prob.id}
                to="/practice"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-[#0d0f13] p-4 hover:border-emerald-500/35 hover:bg-[#141820] transition-colors duration-150"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                      {prob.title}
                    </h3>
                    <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${badgeStyle(prob.difficulty)}`}>
                      {prob.difficulty}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Topic: {prob.topic} • {prob.estTime}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="text-xs font-medium text-cyan-300">{prob.points}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 group-hover:border-emerald-500/40 group-hover:text-emerald-300 transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 rounded-xl cq-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
              <Clock className="h-4 w-4 text-zinc-400" />
              Recent Activity
            </h2>
          </div>

          <div className="space-y-2.5">
            {recentFeed.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-white/[0.06] bg-[#0d0f13] p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-100">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">
                    {item.detail}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">{item.time}</p>
                </div>

                <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-medium ${badgeStyle(item.badge)}`}>
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions / Navigation Shortcuts */}
      <section className="rounded-xl cq-surface p-6">
        <h2 className="text-base font-semibold text-zinc-50 mb-1">Quick Actions</h2>
        <p className="text-xs text-zinc-400 mb-4">
          Jump directly to your most-used CodeQuest workspaces.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/practice"
            className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#0d0f13] px-4 py-3 text-sm font-medium text-zinc-200 hover:border-emerald-500/35 hover:text-white transition-colors"
          >
            <Code2 className="h-4 w-4 text-emerald-400" />
            <span>View Problems</span>
          </Link>

          <Link
            to="/add-problem"
            className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#0d0f13] px-4 py-3 text-sm font-medium text-zinc-200 hover:border-lime-500/35 hover:text-white transition-colors"
          >
            <PlusCircle className="h-4 w-4 text-lime-400" />
            <span>Add New Problem</span>
          </Link>

          <Link
            to="/leaderboard"
            className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#0d0f13] px-4 py-3 text-sm font-medium text-zinc-200 hover:border-amber-500/35 hover:text-white transition-colors"
          >
            <Trophy className="h-4 w-4 text-amber-400" />
            <span>Leaderboard</span>
          </Link>

          <Link
            to="/ai-chat"
            className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#0d0f13] px-4 py-3 text-sm font-medium text-zinc-200 hover:border-cyan-500/35 hover:text-white transition-colors"
          >
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span>Ask AI Tutor</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Dashboard

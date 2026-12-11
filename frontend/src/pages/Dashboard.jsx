import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Flame,
  Zap,
  ArrowUpRight,
  TrendingUp,
  Sparkles,
  Target,
  Clock,
  UserCheck,
  GraduationCap,
  ChevronRight,
  ExternalLink,
  Trophy
} from 'lucide-react'
import { getProfile } from '../services/ProblemApi'
import { getDSAStats } from '../services/dsaApi'

const formatVerificationLabel = (source) => {
  if (source === 'leetcode_recent_ac') return 'LeetCode Sync'
  if (source === 'historical_import') return 'Historical Import'
  if (source === 'manual_verified') return 'Manual Verified'
  return 'Verified'
}

const formatSolvedDate = (value) => {
  if (!value) return 'Recently'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

function Dashboard() {
  const [student, setStudent] = useState(null)
  const [dsaStats, setDsaStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const initDashboard = async () => {
      try {
        const [profileRes, dsaRes] = await Promise.all([
          getProfile().catch(() => null),
          getDSAStats().catch(() => null)
        ])
        if (!active) return
        setStudent(
          profileRes ? profileRes.student || profileRes.user || profileRes : null
        )
        setDsaStats(dsaRes?.stats || null)
      } catch {
        if (!active) return
        setStudent(null)
        setDsaStats(null)
      } finally {
        if (active) setLoading(false)
      }
    }

    initDashboard()

    const handleProgressUpdated = async (event) => {
      if (event?.detail && typeof event.detail === 'object') {
        setDsaStats(event.detail)
      } else {
        await initDashboard()
      }
    }

    window.addEventListener('dsa-progress-updated', handleProgressUpdated)
    return () => {
      active = false
      window.removeEventListener('dsa-progress-updated', handleProgressUpdated)
    }
  }, [])

  const totalProblems = dsaStats?.totalProblems ?? 200
  const solvedCount = dsaStats?.solvedCount ?? 0
  const unsolvedCount = dsaStats?.unsolvedCount ?? Math.max(0, totalProblems - solvedCount)
  const completionPct = dsaStats?.completionPercentage ?? 0
  const currentStreak = dsaStats?.streak?.currentStreak ?? 0
  const longestStreak = dsaStats?.streak?.longestStreak ?? 0
  const totalPoints = dsaStats?.totalPoints ?? 0
  const weeklyPoints = dsaStats?.weeklyPoints ?? 0
  const dailyGoal = dsaStats?.dailyGoal ?? {
    solvedToday: 0,
    target: 5,
    remaining: 5,
    percentage: 0
  }

  const weeklyActivity = dsaStats?.weeklyActivity || []
  const maxWeeklySolved = Math.max(
    dailyGoal.target || 5,
    ...weeklyActivity.map((item) => item.solved || 0),
    1
  )

  const difficultyRows = [
    {
      label: 'Easy',
      ...(dsaStats?.difficultyBreakdown?.Easy || { solved: 0, total: 0, percentage: 0 }),
      barColor: 'bg-emerald-400',
      textColor: 'text-emerald-400'
    },
    {
      label: 'Medium',
      ...(dsaStats?.difficultyBreakdown?.Medium || { solved: 0, total: 0, percentage: 0 }),
      barColor: 'bg-amber-400',
      textColor: 'text-amber-400'
    },
    {
      label: 'Hard',
      ...(dsaStats?.difficultyBreakdown?.Hard || { solved: 0, total: 0, percentage: 0 }),
      barColor: 'bg-rose-400',
      textColor: 'text-rose-400'
    }
  ]

  const stats = [
    {
      label: 'Problems Solved',
      value: `${solvedCount} / ${totalProblems}`,
      subtext: `${unsolvedCount} remaining in catalog`,
      icon: CheckCircle2,
      accent: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
      valueColor: 'text-emerald-400'
    },
    {
      label: 'Overall Completion',
      value: `${completionPct}%`,
      subtext: `${dailyGoal.solvedToday} solved today`,
      icon: Target,
      accent: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-400',
      valueColor: 'text-cyan-400'
    },
    {
      label: 'Current Streak',
      value: `${currentStreak} Days`,
      subtext: `Longest: ${longestStreak} days`,
      icon: Flame,
      accent: 'border-lime-500/25 bg-lime-500/10 text-lime-400',
      valueColor: 'text-lime-400'
    },
    {
      label: 'Verified Points',
      value: String(totalPoints),
      subtext: `+${weeklyPoints} pts in last 7 days`,
      icon: Zap,
      accent: 'border-amber-500/25 bg-amber-500/10 text-amber-400',
      valueColor: 'text-amber-400'
    }
  ]

  const recommendedPractice = dsaStats?.recommendedProblems || []
  const recentCompletions = dsaStats?.recentCompletions || []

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
              Dashboard Overview • 200-Problem DSA Roadmap
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
              Welcome back{student?.name ? `, ${student.name}` : ''}!
            </h1>

            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Track your verified LeetCode solves across all {totalProblems} curated DSA problems, monitor daily consistency, and review topic mastery in real time.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/dsa-tracker"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150"
              >
                <Target className="h-4 w-4" />
                Open DSA Tracker
              </Link>

              <Link
                to="/progress"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800 hover:text-white transition-colors duration-150"
              >
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                My Progress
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
                {loading ? '—' : stat.value}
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
                Verified DSA problems solved over the last 7 days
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

          {weeklyActivity.length > 0 ? (
            <div className="grid grid-cols-7 items-end gap-2 sm:gap-4 h-44 pt-4">
              {weeklyActivity.map((item) => {
                const barHeight =
                  item.solved > 0
                    ? `${Math.max(12, Math.round((item.solved / maxWeeklySolved) * 100))}%`
                    : '0%'
                return (
                  <div key={item.date} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-[11px] font-semibold text-zinc-300 tabular-nums">
                      {item.solved}
                    </span>
                    <div className="w-full max-w-[34px] flex-1 flex items-end rounded-md bg-[#090a0d] p-1 border border-white/[0.06]">
                      <div
                        style={{ height: barHeight }}
                        className="w-full rounded-sm bg-emerald-500/85 transition-all duration-300 hover:bg-emerald-400"
                        title={`${item.date}: ${item.solved} verified solve(s)`}
                      />
                    </div>
                    <span className="text-xs text-zinc-400">{item.day}</span>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-zinc-800 bg-[#0d0f13] px-4 text-center text-xs text-zinc-400">
              Sign in and verify problems in the DSA Tracker to populate your 7-day completion chart.
            </div>
          )}
        </div>

        {/* Daily Coding Goal + Difficulty Breakdown */}
        <div className="lg:col-span-5 rounded-xl cq-surface p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
                <Target className="h-4 w-4 text-cyan-400" />
                Daily Coding Goal
              </h2>
              <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-300 tabular-nums">
                {dailyGoal.percentage}% Completed
              </span>
            </div>

            <p className="mt-2 text-sm text-zinc-400">
              You have verified{' '}
              <span className="font-semibold text-zinc-100 tabular-nums">
                {dailyGoal.solvedToday} out of {dailyGoal.target}
              </span>{' '}
              problems today.
            </p>

            <div className="mt-5">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  style={{ width: `${dailyGoal.percentage}%` }}
                  className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-zinc-500 tabular-nums">
                <span>{dailyGoal.solvedToday} solved today</span>
                <span>Target: {dailyGoal.target} problems</span>
              </div>
            </div>
          </div>

          {/* Difficulty Breakdown */}
          <div className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Difficulty Breakdown ({totalProblems} Total)
            </p>
            <div className="space-y-2.5 text-xs">
              {difficultyRows.map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-zinc-300 mb-1">
                    <span>{row.label}</span>
                    <span className={`tabular-nums ${row.textColor}`}>
                      {row.solved} / {row.total} ({row.percentage}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-800">
                    <div
                      style={{ width: `${row.percentage}%` }}
                      className={`h-full rounded-full ${row.barColor} transition-all duration-300`}
                    />
                  </div>
                </div>
              ))}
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
                Next unsolved problems from the {totalProblems}-problem DSA catalog
              </p>
            </div>

            <Link
              to="/dsa-tracker"
              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 transition-colors"
            >
              Browse All
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recommendedPractice.length > 0 ? (
            <div className="space-y-2.5">
              {recommendedPractice.map((prob) => (
                <div
                  key={prob._id || prob.slug}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-[#0d0f13] p-4 hover:border-emerald-500/35 hover:bg-[#141820] transition-colors duration-150"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-zinc-500 tabular-nums">
                        #{prob.order}
                      </span>
                      <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                        {prob.title}
                      </h3>
                      <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${badgeStyle(prob.difficulty)}`}>
                        {prob.difficulty}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">
                      Topic: {prob.category} • +{prob.points} pts
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <a
                      href={prob.leetcodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                    >
                      Solve
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-zinc-800 bg-[#0d0f13] p-4 text-xs text-zinc-400">
              {dsaStats
                ? 'Congratulations! You have solved every curated problem in the 200-problem catalog.'
                : 'Sign in and open the DSA Tracker to view your next recommended unsolved problems.'}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 rounded-xl cq-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
              <Clock className="h-4 w-4 text-zinc-400" />
              Recent Verified Activity
            </h2>
          </div>

          {recentCompletions.length > 0 ? (
            <div className="space-y-2.5">
              {recentCompletions.slice(0, 4).map((item) => (
                <div
                  key={item.slug}
                  className="flex items-start justify-between gap-3 rounded-lg border border-white/[0.06] bg-[#0d0f13] p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-100">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-zinc-400">
                      {item.category} • {formatVerificationLabel(item.verificationSource)}
                    </p>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      {formatSolvedDate(item.solvedAt)}
                    </p>
                  </div>

                  <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-medium ${badgeStyle(item.difficulty)}`}>
                    {item.difficulty}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-zinc-800 bg-[#0d0f13] p-4 text-xs text-zinc-400">
              No verified problem completions yet. Connect your LeetCode account or verify solved problems in the DSA Tracker.
            </div>
          )}
        </div>
      </section>

      {/* LeetCode DSA Tracker Summary */}
      <section className="rounded-xl cq-surface p-6 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
                <Target className="h-4 w-4 text-emerald-400" />
                Topic-Wise DSA Progress
              </h2>
              {dsaStats?.account?.connected && (
                <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  @{dsaStats.account.leetcodeUsername}
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Synchronized across all {totalProblems} curated LeetCode DSA problems
            </p>
          </div>

          <Link
            to="/dsa-tracker"
            className="inline-flex items-center gap-1.5 self-start rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors sm:self-auto"
          >
            Open DSA Tracker
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {dsaStats ? (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(dsaStats.categoryBreakdown || []).map((cat) => (
              <div
                key={cat.category}
                className="rounded-lg border border-white/[0.06] bg-[#0d0f13] p-3"
              >
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="truncate font-medium text-zinc-200">{cat.category}</span>
                  <span className="text-emerald-400 tabular-nums shrink-0 ml-2">
                    {cat.solved}/{cat.total} ({cat.percentage}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    style={{ width: `${cat.percentage}%` }}
                    className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-zinc-800 bg-[#0d0f13] p-4 text-xs text-zinc-400">
            Sign in and open the DSA Tracker to connect your LeetCode account and track all {totalProblems} curated problems.
          </div>
        )}
      </section>

      {/* Quick Actions / Navigation Shortcuts */}
      <section className="rounded-xl cq-surface p-6">
        <h2 className="text-base font-semibold text-zinc-50 mb-1">Quick Actions</h2>
        <p className="text-xs text-zinc-400 mb-4">
          Jump directly to your most-used CodeQuest workspaces.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/dsa-tracker"
            className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#0d0f13] px-4 py-3 text-sm font-medium text-zinc-200 hover:border-emerald-500/35 hover:text-white transition-colors"
          >
            <Target className="h-4 w-4 text-emerald-400" />
            <span>DSA Tracker</span>
          </Link>

          <Link
            to="/progress"
            className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#0d0f13] px-4 py-3 text-sm font-medium text-zinc-200 hover:border-lime-500/35 hover:text-white transition-colors"
          >
            <TrendingUp className="h-4 w-4 text-lime-400" />
            <span>My Progress</span>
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

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Flame,
  Zap,
  Target,
  TrendingUp,
  Award,
  CalendarDays,
  ArrowUpRight,
  Clock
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

function MyProgress() {
  const [student, setStudent] = useState(null)
  const [dsaStats, setDsaStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const initProgress = async () => {
      try {
        const [profileRes, statsRes] = await Promise.all([
          getProfile().catch(() => null),
          getDSAStats().catch(() => null)
        ])
        if (!active) return
        setStudent(
          profileRes ? profileRes.student || profileRes.user || profileRes : null
        )
        setDsaStats(statsRes?.stats || null)
      } catch {
        if (!active) return
        setStudent(null)
        setDsaStats(null)
      } finally {
        if (active) setLoading(false)
      }
    }

    initProgress()

    const handleProgressUpdated = async (event) => {
      if (event?.detail && typeof event.detail === 'object') {
        setDsaStats(event.detail)
      } else {
        await initProgress()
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
  const activeDays = dsaStats?.streak?.activeDays ?? 0
  const totalPoints = dsaStats?.totalPoints ?? 0
  const weeklyPoints = dsaStats?.weeklyPoints ?? 0

  const dailyGoal = dsaStats?.dailyGoal ?? {
    solvedToday: 0,
    target: 5,
    remaining: 5,
    percentage: 0
  }

  const weeklyTrend = dsaStats?.weeklyActivity || []
  const maxWeeklySolved = Math.max(
    dailyGoal.target || 5,
    ...weeklyTrend.map((d) => d.solved || 0),
    1
  )

  const streakHeatmap = dsaStats?.streakHeatmap || []
  const topicStats = dsaStats?.categoryBreakdown || []
  const recentCompletions = dsaStats?.recentCompletions || []

  const difficultyBreakdown = [
    {
      label: 'Easy',
      ...(dsaStats?.difficultyBreakdown?.Easy || { solved: 0, total: 0, percentage: 0 }),
      barClass: 'bg-emerald-500',
      badgeClass: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30'
    },
    {
      label: 'Medium',
      ...(dsaStats?.difficultyBreakdown?.Medium || { solved: 0, total: 0, percentage: 0 }),
      barClass: 'bg-amber-500',
      badgeClass: 'text-amber-300 bg-amber-500/15 border-amber-500/30'
    },
    {
      label: 'Hard',
      ...(dsaStats?.difficultyBreakdown?.Hard || { solved: 0, total: 0, percentage: 0 }),
      barClass: 'bg-rose-500',
      badgeClass: 'text-rose-300 bg-rose-500/15 border-rose-500/30'
    }
  ]

  const heatColor = (solved) => {
    if (!solved) return 'bg-zinc-900 border-zinc-800'
    if (solved === 1) return 'bg-emerald-950/90 border-emerald-900/70'
    if (solved === 2) return 'bg-emerald-800/80 border-emerald-700/60'
    if (solved <= 4) return 'bg-emerald-600/90 border-emerald-500/60'
    return 'bg-lime-400 border-lime-300/70'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-300">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Performance Analytics</span>
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50">
            My Progress
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            {student?.name
              ? `Verified DSA progress and streak analytics for ${student.name} (${totalProblems} problems).`
              : `Track your verified LeetCode consistency, difficulty distribution, and progress across ${totalProblems} curated problems.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex items-center gap-2 rounded-lg border border-lime-500/25 bg-lime-500/10 px-3.5 py-2 text-xs font-semibold text-lime-300">
            <Award className="h-4 w-4 text-lime-400" />
            <span>{currentStreak}-Day Active Streak</span>
          </div>
          <Link
            to="/dsa-tracker"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
          >
            <span>Open DSA Tracker</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl cq-surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Problems Solved</h2>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-semibold text-emerald-400 tabular-nums">
            {loading ? '—' : solvedCount}{' '}
            <span className="text-sm font-normal text-zinc-500">/ {totalProblems}</span>
          </p>
          <p className="mt-1 text-xs text-zinc-400 tabular-nums">
            {completionPct}% completed • {unsolvedCount} remaining
          </p>
        </div>

        <div className="rounded-xl cq-surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Current Streak</h2>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-lime-500/25 bg-lime-500/10 text-lime-400">
              <Flame className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-semibold text-lime-400 tabular-nums">
            {loading ? '—' : `${currentStreak} Days`}
          </p>
          <p className="mt-1 text-xs text-zinc-400 tabular-nums">
            {activeDays} active days • Longest: {longestStreak} days
          </p>
        </div>

        <div className="rounded-xl cq-surface p-5 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Verified Points</h2>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
              <Zap className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-semibold text-cyan-400 tabular-nums">
            {loading ? '—' : totalPoints}
          </p>
          <p className="mt-1 text-xs text-zinc-400 tabular-nums">
            +{weeklyPoints} pts in last 7 days • {completionPct}% roadmap
          </p>
        </div>
      </div>

      {/* Daily Coding Goal + Difficulty-wise Progress */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Daily Coding Goal + 21-Day Streak Heatmap */}
        <div className="lg:col-span-6 rounded-xl cq-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
              <Target className="h-4 w-4 text-emerald-400" />
              Daily Coding Goal
            </h2>
            <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300 tabular-nums">
              {dailyGoal.percentage}% Completed
            </span>
          </div>

          <p className="text-sm text-zinc-300 mb-4">
            You have solved{' '}
            <span className="font-semibold text-zinc-100 tabular-nums">
              {dailyGoal.solvedToday} out of {dailyGoal.target}
            </span>{' '}
            problems today.
          </p>

          <div className="bg-zinc-800 h-2.5 rounded-full overflow-hidden">
            <div
              style={{ width: `${dailyGoal.percentage}%` }}
              className="bg-emerald-400 h-full rounded-full transition-all duration-300"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-zinc-400 tabular-nums">
            <span>{dailyGoal.solvedToday} solved today</span>
            <span>{dailyGoal.remaining} remaining for daily target</span>
          </div>

          {/* Streak Activity Heatmap */}
          <div className="mt-6 border-t border-white/[0.06] pt-5">
            <div className="flex items-center justify-between mb-3">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                <CalendarDays className="h-3.5 w-3.5 text-cyan-400" />
                21-Day Verified Activity
              </span>
              <span className="text-[11px] text-zinc-500">Less → More</span>
            </div>

            {streakHeatmap.length > 0 ? (
              <div className="grid grid-cols-7 gap-2">
                {streakHeatmap.map((entry) => (
                  <div
                    key={entry.date}
                    title={`${entry.date}: ${entry.solved} verified solve(s)`}
                    className={`h-7 rounded-md border transition-colors ${heatColor(entry.solved)}`}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-zinc-800 bg-[#0d0f13] p-3 text-xs text-zinc-400">
                Sign in to view your 21-day verified completion heatmap.
              </div>
            )}
          </div>
        </div>

        {/* Difficulty-wise Progress */}
        <div className="lg:col-span-6 rounded-xl cq-surface p-6">
          <h2 className="text-base font-semibold text-zinc-50 mb-1">
            Difficulty-wise Progress
          </h2>
          <p className="text-xs text-zinc-400 mb-5 tabular-nums">
            Distribution across Easy, Medium, and Hard challenges ({solvedCount} / {totalProblems} solved)
          </p>

          <div className="space-y-5">
            {difficultyBreakdown.map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-medium ${item.badgeClass}`}
                  >
                    {item.label}
                  </span>
                  <span className="font-medium text-zinc-200 tabular-nums">
                    {item.solved}{' '}
                    <span className="text-zinc-500 font-normal">
                      / {item.total} ({item.percentage}%)
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    style={{ width: `${item.percentage}%` }}
                    className={`h-full rounded-full ${item.barClass} transition-all duration-300`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Recent Verified Solves */}
          <div className="mt-6 border-t border-white/[0.06] pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-3">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              Latest Verified Completions
            </p>
            {recentCompletions.length > 0 ? (
              <div className="space-y-2">
                {recentCompletions.slice(0, 3).map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#0d0f13] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-zinc-100">{item.title}</p>
                      <p className="text-[11px] text-zinc-400">
                        {item.category} • {formatVerificationLabel(item.verificationSource)}
                      </p>
                    </div>
                    <span className="shrink-0 text-[11px] text-zinc-500">
                      {formatSolvedDate(item.solvedAt)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-400">
                No verified problems yet. Sync or verify problems in the DSA Tracker.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart + Topic Mastery */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-xl cq-surface p-6">
          <h2 className="text-base font-semibold text-zinc-50 mb-1">
            Weekly Activity Breakdown
          </h2>
          <p className="text-xs text-zinc-400 mb-6">
            Verified solves over the last 7 days vs. {dailyGoal.target}-problem daily target
          </p>

          {weeklyTrend.length > 0 ? (
            <div className="grid grid-cols-7 items-end gap-2 sm:gap-3 h-44">
              {weeklyTrend.map((item) => {
                const heightPct =
                  item.solved > 0
                    ? Math.max(12, Math.round((item.solved / maxWeeklySolved) * 100))
                    : 0
                return (
                  <div key={item.date} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-xs font-semibold text-zinc-300 tabular-nums">
                      {item.solved}
                    </span>
                    <div className="w-full max-w-[34px] flex-1 flex items-end rounded-md border border-white/[0.06] bg-[#090a0d] p-1">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="w-full rounded-sm bg-emerald-500/85 transition-all duration-300"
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
              Sign in to view your weekly activity breakdown.
            </div>
          )}
        </div>

        <div className="lg:col-span-7 rounded-xl cq-surface p-6">
          <h2 className="text-base font-semibold text-zinc-50 mb-1">
            Topic Mastery
          </h2>
          <p className="text-xs text-zinc-400 mb-5">
            Progress across all {topicStats.length || 12} DSA topics totaling {totalProblems} problems
          </p>

          {topicStats.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {topicStats.map((item) => (
                <div
                  key={item.category}
                  className="rounded-lg border border-white/[0.06] bg-[#0d0f13] p-3"
                >
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="truncate font-medium text-zinc-200">{item.category}</span>
                    <span className="text-zinc-400 tabular-nums shrink-0 ml-2">
                      {item.solved}/{item.total} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      style={{ width: `${item.percentage}%` }}
                      className="h-full rounded-full bg-cyan-400 transition-all duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-zinc-800 bg-[#0d0f13] p-4 text-xs text-zinc-400">
              Sign in and open the DSA Tracker to track progress across all {totalProblems} curated problems.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyProgress

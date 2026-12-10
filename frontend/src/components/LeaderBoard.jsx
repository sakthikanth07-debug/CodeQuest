import { useEffect, useState } from 'react'
import { Trophy, Crown, Medal, TrendingUp, Zap } from 'lucide-react'
import { getProfile } from '../services/ProblemApi'

const students = [
  { rank: 1, name: 'Arun', points: 3200, streak: '24 Days', solved: 164 },
  { rank: 2, name: 'Rahul', points: 2900, streak: '19 Days', solved: 151 },
  { rank: 3, name: 'Priya', points: 2750, streak: '17 Days', solved: 142 },
  { rank: 4, name: 'Student', points: 2450, streak: '12 Days', solved: 128 },
  { rank: 5, name: 'Karthik', points: 2200, streak: '9 Days', solved: 115 }
]

function Leaderboard() {
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    let active = true
    const loadProfile = async () => {
      try {
        const res = await getProfile()
        if (active) setCurrentUser(res.student || res.user || res)
      } catch {
        if (active) setCurrentUser(null)
      }
    }
    loadProfile()
    return () => {
      active = false
    }
  }, [])

  const topThree = students.slice(0, 3)
  const maxPoints = students[0]?.points || 3200

  const podiumConfig = {
    1: {
      border: 'border-amber-500/35 bg-[#12151b]',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      avatar: 'border-amber-500/35 bg-amber-500/15 text-amber-300',
      icon: Crown,
      iconColor: 'text-amber-400',
      label: '1st Place'
    },
    2: {
      border: 'border-zinc-500/35 bg-[#12151b]',
      badge: 'bg-zinc-500/10 text-zinc-200 border-zinc-500/30',
      avatar: 'border-zinc-500/35 bg-zinc-500/15 text-zinc-200',
      icon: Medal,
      iconColor: 'text-zinc-300',
      label: '2nd Place'
    },
    3: {
      border: 'border-orange-500/35 bg-[#12151b]',
      badge: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
      avatar: 'border-orange-500/35 bg-orange-500/15 text-orange-300',
      icon: Medal,
      iconColor: 'text-orange-400',
      label: '3rd Place'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-300">
            <Trophy className="h-3.5 w-3.5" />
            <span>Global Rankings</span>
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50">
            Leaderboard
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Top coders ranked by problem-solving points and consistency.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#12151b] px-3.5 py-2 text-xs font-medium text-zinc-300 self-start sm:self-auto">
          <TrendingUp className="h-4 w-4 text-emerald-400" />
          <span>Season 2026 • Live Standings</span>
        </div>
      </div>

      {/* Top 3 Highlighted Podium Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {topThree.map((student) => {
          const style = podiumConfig[student.rank]
          const Icon = style.icon
          const pct = Math.round((student.points / maxPoints) * 100)

          return (
            <div
              key={student.rank}
              className={`relative overflow-hidden rounded-xl border p-5 shadow-[0_1px_2px_rgba(0,0,0,0.45),0_8px_24px_rgba(0,0,0,0.24)] transition-colors duration-150 ${style.border}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${style.badge}`}
                >
                  <Icon className={`h-3.5 w-3.5 ${style.iconColor}`} />
                  {style.label}
                </span>

                <span className="text-xs font-semibold text-zinc-400 tabular-nums">
                  #{student.rank}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3.5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border text-base font-bold ${style.avatar}`}
                >
                  {student.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-zinc-50">
                    {student.name}
                  </h2>
                  <p className="text-xs text-zinc-400">
                    {student.solved} solved • {student.streak}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-400">Total Score</span>
                <span className="inline-flex items-center gap-1 text-xl font-semibold text-zinc-50 tabular-nums">
                  <Zap className="h-4 w-4 text-emerald-400" />
                  {student.points}
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  style={{ width: `${pct}%` }}
                  className="h-full rounded-full bg-emerald-400"
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Full Leaderboard Table */}
      <div className="overflow-x-auto rounded-xl cq-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/[0.07] bg-[#0d0f13] text-xs uppercase tracking-wider text-zinc-400">
            <tr>
              <th className="p-4 font-semibold">Rank</th>
              <th className="p-4 font-semibold">Student</th>
              <th className="p-4 font-semibold hidden sm:table-cell">Performance</th>
              <th className="p-4 font-semibold text-right">Points</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.06]">
            {students.map((student) => {
              const pct = Math.round((student.points / maxPoints) * 100)
              const isCurrent =
                currentUser?.name &&
                student.name.toLowerCase() === currentUser.name.toLowerCase()

              return (
                <tr
                  key={student.rank}
                  className={`transition-colors ${
                    isCurrent
                      ? 'bg-emerald-500/10 hover:bg-emerald-500/15'
                      : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <td className="p-4 whitespace-nowrap">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border text-xs font-semibold tabular-nums ${
                        student.rank === 1
                          ? 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                          : student.rank === 2
                          ? 'border-zinc-500/35 bg-zinc-500/10 text-zinc-200'
                          : student.rank === 3
                          ? 'border-orange-500/35 bg-orange-500/10 text-orange-300'
                          : 'border-zinc-800 bg-[#0d0f13] text-zinc-400'
                      }`}
                    >
                      #{student.rank}
                    </span>
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald-500/25 bg-emerald-500/10 text-xs font-bold text-emerald-300">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-zinc-100">
                            {student.name}
                          </span>
                          {isCurrent && (
                            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                              You
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-500 sm:hidden">
                          {student.solved} solved • {student.streak}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 hidden sm:table-cell min-w-[200px]">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-emerald-400"
                        />
                      </div>
                      <span className="text-xs text-zinc-400 tabular-nums w-10 text-right">
                        {pct}%
                      </span>
                    </div>
                  </td>

                  <td className="p-4 text-right font-semibold text-emerald-400 tabular-nums whitespace-nowrap">
                    {student.points}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Leaderboard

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
      border: 'border-amber-500/45 bg-gradient-to-br from-amber-500/15 via-slate-900/95 to-slate-900',
      badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      avatar: 'from-amber-400 to-orange-500',
      icon: Crown,
      iconColor: 'text-amber-400',
      label: '1st Place'
    },
    2: {
      border: 'border-slate-400/40 bg-gradient-to-br from-slate-400/15 via-slate-900/95 to-slate-900',
      badge: 'bg-slate-400/20 text-slate-200 border-slate-400/40',
      avatar: 'from-slate-300 to-slate-500',
      icon: Medal,
      iconColor: 'text-slate-300',
      label: '2nd Place'
    },
    3: {
      border: 'border-orange-500/40 bg-gradient-to-br from-orange-500/15 via-slate-900/95 to-slate-900',
      badge: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
      avatar: 'from-orange-400 to-amber-700',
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
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            <Trophy className="h-3.5 w-3.5" />
            <span>Global Rankings</span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Leaderboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Top coders ranked by problem-solving points and consistency.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2 text-xs font-medium text-slate-300 self-start sm:self-auto">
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
              className={`relative overflow-hidden rounded-2xl border p-5 shadow-xl transition-transform duration-200 hover:-translate-y-0.5 ${style.border}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
                >
                  <Icon className={`h-3.5 w-3.5 ${style.iconColor}`} />
                  {style.label}
                </span>

                <span className="text-xs font-bold text-slate-400 tabular-nums">
                  #{student.rank}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg font-extrabold text-white shadow-md ${style.avatar}`}
                >
                  {student.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-lg font-bold text-white">
                    {student.name}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {student.solved} solved • {student.streak}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs font-medium text-slate-400">Total Score</span>
                <span className="inline-flex items-center gap-1 text-2xl font-extrabold text-white tabular-nums">
                  <Zap className="h-4 w-4 text-blue-400" />
                  {student.points}
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  style={{ width: `${pct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Full Leaderboard Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 shadow-xl">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-900/90 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="p-4 font-semibold">Rank</th>
              <th className="p-4 font-semibold">Student</th>
              <th className="p-4 font-semibold hidden sm:table-cell">Performance</th>
              <th className="p-4 font-semibold text-right">Points</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/80">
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
                      ? 'bg-blue-600/10 hover:bg-blue-600/15'
                      : 'hover:bg-slate-900/60'
                  }`}
                >
                  <td className="p-4 whitespace-nowrap">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold tabular-nums ${
                        student.rank === 1
                          ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                          : student.rank === 2
                          ? 'border-slate-400/40 bg-slate-400/15 text-slate-200'
                          : student.rank === 3
                          ? 'border-orange-500/40 bg-orange-500/15 text-orange-300'
                          : 'border-slate-800 bg-slate-900 text-slate-400'
                      }`}
                    >
                      #{student.rank}
                    </span>
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600/80 to-violet-600/80 text-sm font-bold text-white">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">
                            {student.name}
                          </span>
                          {isCurrent && (
                            <span className="rounded-full border border-blue-500/40 bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                              You
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 sm:hidden">
                          {student.solved} solved • {student.streak}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 hidden sm:table-cell min-w-[200px]">
                    <div className="flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                        />
                      </div>
                      <span className="text-xs text-slate-400 tabular-nums w-10 text-right">
                        {pct}%
                      </span>
                    </div>
                  </td>

                  <td className="p-4 text-right font-bold text-blue-400 tabular-nums whitespace-nowrap">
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

import { Tag, ArrowUpRight, Code2 } from 'lucide-react'

function TaskCard({ title, topic, difficulty, description }) {
  const difficultyBadge =
    difficulty === 'Easy'
      ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
      : difficulty === 'Medium'
      ? 'border-amber-500/30 bg-amber-500/15 text-amber-300'
      : 'border-rose-500/30 bg-rose-500/15 text-rose-300'

  const dotColor =
    difficulty === 'Easy'
      ? 'bg-emerald-400'
      : difficulty === 'Medium'
      ? 'bg-amber-400'
      : 'bg-rose-400'

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-5 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-blue-500/10">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-blue-400 group-hover:border-blue-500/30 group-hover:text-blue-300 transition-colors">
            <Code2 className="h-5 w-5" />
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${difficultyBadge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
            {difficulty}
          </span>
        </div>

        <h2 className="mt-4 text-lg font-bold tracking-tight text-white group-hover:text-blue-300 transition-colors">
          {title}
        </h2>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-400">
          {description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3.5">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-300">
          <Tag className="h-3 w-3 text-violet-400" />
          {topic}
        </span>

        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 group-hover:text-blue-300">
          Practice
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  )
}

export default TaskCard

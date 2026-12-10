import { Tag, ArrowUpRight, Code2 } from 'lucide-react'

function TaskCard({ title, topic, difficulty, description }) {
  const difficultyBadge =
    difficulty === 'Easy'
      ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
      : difficulty === 'Medium'
      ? 'border-amber-500/25 bg-amber-500/10 text-amber-300'
      : 'border-rose-500/25 bg-rose-500/10 text-rose-300'

  const dotColor =
    difficulty === 'Easy'
      ? 'bg-emerald-400'
      : difficulty === 'Medium'
      ? 'bg-amber-400'
      : 'bg-rose-400'

  return (
    <article className="group flex flex-col justify-between rounded-xl cq-surface p-5 transition-all duration-150 hover:border-emerald-500/35">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-[#0d0f13] text-emerald-400 group-hover:border-emerald-500/30 transition-colors">
            <Code2 className="h-4 w-4" />
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${difficultyBadge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
            {difficulty}
          </span>
        </div>

        <h2 className="mt-4 text-base font-semibold tracking-tight text-zinc-50 group-hover:text-emerald-300 transition-colors">
          {title}
        </h2>

        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-zinc-400">
          {description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-[#0d0f13] px-2.5 py-1 text-xs font-medium text-zinc-300">
          <Tag className="h-3 w-3 text-cyan-400" />
          {topic}
        </span>

        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 group-hover:text-emerald-300 transition-colors">
          Practice
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  )
}

export default TaskCard

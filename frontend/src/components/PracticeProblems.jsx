import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  Plus,
  LayoutGrid,
  List,
  Code2,
  SlidersHorizontal,
  X
} from 'lucide-react'
import TaskCard from '../components/TaskCard'

const initialProblems = [
  {
    id: 1,
    title: 'Two Sum',
    topic: 'Arrays',
    difficulty: 'Easy',
    description: 'Find two numbers that add up to the target.'
  },
  {
    id: 2,
    title: 'Valid Parentheses',
    topic: 'Stack',
    difficulty: 'Medium',
    description: 'Check whether the brackets are valid.'
  },
  {
    id: 3,
    title: 'Longest Substring',
    topic: 'Strings',
    difficulty: 'Hard',
    description: 'Find the longest substring without repeating characters.'
  }
]

function loadAllProblems() {
  try {
    const savedProblems = JSON.parse(
      localStorage.getItem('codequestProblems') || '[]'
    )
    return [...initialProblems, ...savedProblems]
  } catch {
    return initialProblems
  }
}

function PracticeProblems() {
  const [problems] = useState(loadAllProblems)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')
  const [selectedTopic, setSelectedTopic] = useState('All')
  const [viewMode, setViewMode] = useState('grid')

  const topics = useMemo(() => {
    const unique = new Set(problems.map((p) => p.topic).filter(Boolean))
    return ['All', ...Array.from(unique)]
  }, [problems])

  const filteredProblems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return problems.filter((problem) => {
      const matchesDifficulty =
        selectedDifficulty === 'All' || problem.difficulty === selectedDifficulty
      const matchesTopic =
        selectedTopic === 'All' || problem.topic === selectedTopic
      const matchesQuery =
        !query ||
        problem.title?.toLowerCase().includes(query) ||
        problem.topic?.toLowerCase().includes(query) ||
        problem.description?.toLowerCase().includes(query)
      return matchesDifficulty && matchesTopic && matchesQuery
    })
  }, [problems, searchQuery, selectedDifficulty, selectedTopic])

  const difficulties = ['All', 'Easy', 'Medium', 'Hard']

  const difficultyBadge = (difficulty) => {
    if (difficulty === 'Easy') {
      return 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
    }
    if (difficulty === 'Medium') {
      return 'border-amber-500/25 bg-amber-500/10 text-amber-300'
    }
    return 'border-rose-500/25 bg-rose-500/10 text-rose-300'
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedDifficulty('All')
    setSelectedTopic('All')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            <Code2 className="h-3.5 w-3.5" />
            <span>Curated &amp; Custom Challenges</span>
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50">
            Practice Problems
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Filter by difficulty or topic and sharpen your algorithmic problem solving.
          </p>
        </div>

        <Link
          to="/add-problem"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Problem
        </Link>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="rounded-xl cq-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problems by title, topic, or description..."
              aria-label="Search practice problems"
              className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2 pl-10 pr-9 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Difficulty Pills + View Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#090a0d] p-1">
              {difficulties.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedDifficulty(level)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    selectedDifficulty === level
                      ? 'bg-emerald-500 text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#090a0d] p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`rounded-md p-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-zinc-800 text-emerald-400'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                className={`rounded-md p-1.5 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-zinc-800 text-emerald-400'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category / Topic Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Topics:
            </span>
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedTopic === topic
                    ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200'
                    : 'border-zinc-800 bg-[#0d0f13] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <span className="text-xs text-zinc-400 tabular-nums">
            Showing <strong className="text-zinc-200">{filteredProblems.length}</strong> of {problems.length} problems
          </span>
        </div>
      </div>

      {/* Problem Cards / Table / Empty State */}
      {filteredProblems.length === 0 ? (
        <div className="rounded-xl cq-surface p-12 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-800 bg-[#0d0f13] text-zinc-400">
            <Search className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-white">No matching problems</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Try adjusting your search query or clearing your active filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProblems.map((problem) => (
            <TaskCard key={problem.id} {...problem} />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl cq-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/[0.07] bg-[#0d0f13] text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Problem</th>
                <th className="px-5 py-3.5 font-semibold">Topic</th>
                <th className="px-5 py-3.5 font-semibold">Difficulty</th>
                <th className="px-5 py-3.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredProblems.map((problem) => (
                <tr
                  key={problem.id}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-5 py-4 font-semibold text-zinc-100 whitespace-nowrap">
                    {problem.title}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="rounded-md border border-zinc-800 bg-[#0d0f13] px-2.5 py-1 text-xs font-medium text-zinc-300">
                      {problem.topic}
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${difficultyBadge(
                        problem.difficulty
                      )}`}
                    >
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-zinc-400 max-w-md">
                    {problem.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default PracticeProblems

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
      return 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
    }
    if (difficulty === 'Medium') {
      return 'border-amber-500/30 bg-amber-500/15 text-amber-300'
    }
    return 'border-rose-500/30 bg-rose-500/15 text-rose-300'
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
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            <Code2 className="h-3.5 w-3.5" />
            <span>Curated &amp; Custom Challenges</span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Practice Problems
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Filter by difficulty or topic and sharpen your algorithmic problem solving.
          </p>
        </div>

        <Link
          to="/add-problem"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-violet-500 transition-all self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Problem
        </Link>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-4 sm:p-5 shadow-lg space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problems by title, topic, or description..."
              aria-label="Search practice problems"
              className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Difficulty Pills + View Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1">
              {difficulties.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedDifficulty(level)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    selectedDifficulty === level
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`rounded-lg p-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-slate-800 text-blue-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                className={`rounded-lg p-1.5 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-slate-800 text-blue-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category / Topic Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Topics:
            </span>
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                  selectedTopic === topic
                    ? 'border-violet-500/50 bg-violet-500/20 text-violet-200'
                    : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 tabular-nums">
            Showing <strong className="text-slate-200">{filteredProblems.length}</strong> of {problems.length} problems
          </span>
        </div>
      </div>

      {/* Problem Cards / Table / Empty State */}
      {filteredProblems.length === 0 ? (
        <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-12 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-400">
            <Search className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-white">No matching problems</h2>
          <p className="mt-1 text-sm text-slate-400">
            Try adjusting your search query or clearing your active filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-xl border border-blue-500/30 bg-blue-500/15 px-4 py-2 text-sm font-semibold text-blue-300 hover:bg-blue-500/25 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProblems.map((problem) => (
            <TaskCard key={problem.id} {...problem} />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 shadow-lg">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Problem</th>
                <th className="px-5 py-3.5 font-semibold">Topic</th>
                <th className="px-5 py-3.5 font-semibold">Difficulty</th>
                <th className="px-5 py-3.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredProblems.map((problem) => (
                <tr
                  key={problem.id}
                  className="hover:bg-slate-900/60 transition-colors"
                >
                  <td className="px-5 py-4 font-semibold text-white whitespace-nowrap">
                    {problem.title}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300">
                      {problem.topic}
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${difficultyBadge(
                        problem.difficulty
                      )}`}
                    >
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-400 max-w-md">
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

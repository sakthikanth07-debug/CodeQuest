import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  PlusCircle,
  FileText,
  Tag,
  Gauge,
  AlignLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Sparkles
} from 'lucide-react'
import problemschema from '../lib/problemschema'

function createProblemId(count) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `cq-${count + 1}-${Date.now()}`
}

function AddProblem() {
  const [success, setSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [descriptionLength, setDescriptionLength] = useState(0)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(problemschema),
    defaultValues: {
      title: '',
      topic: '',
      description: '',
      difficulty: ''
    }
  })

  const submit = (data) => {
    setSubmitError('')
    setSubmitting(true)

    try {
      const existingProblems = JSON.parse(
        localStorage.getItem('codequestProblems') || '[]'
      )

      const newProblem = {
        id: createProblemId(existingProblems.length),
        ...data
      }

      localStorage.setItem(
        'codequestProblems',
        JSON.stringify([...existingProblems, newProblem])
      )

      setSuccess(true)
      reset()
      setDescriptionLength(0)
    } catch (error) {
      console.error('Failed to save problem:', error)
      setSubmitError('Unable to save problem. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            <PlusCircle className="h-3.5 w-3.5" />
            <span>Create Challenge</span>
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50">
            Add Practice Problem
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Add a new coding problem to your practice collection.
          </p>
        </div>

        <Link
          to="/problems"
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-zinc-800 bg-[#12151b] px-3.5 py-2 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors sm:self-auto"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          Need image upload? Open Problem Manager
        </Link>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit(submit)}
        onChange={() => {
          if (success) setSuccess(false)
          if (submitError) setSubmitError('')
        }}
        className="rounded-xl cq-surface p-6 sm:p-8 space-y-5"
      >
        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <span>{submitError}</span>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="flex flex-col gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>Problem submitted successfully!</span>
            </div>
            <Link
              to="/practice"
              className="inline-flex items-center gap-1 font-semibold text-emerald-200 underline underline-offset-4 hover:text-white"
            >
              View in Practice
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Problem Title */}
          <div className="sm:col-span-2">
            <label
              htmlFor="problem-title"
              className="mb-1.5 flex items-center gap-2 text-xs font-medium text-zinc-300"
            >
              <FileText className="h-3.5 w-3.5 text-emerald-400" />
              Problem Title
            </label>
            <input
              id="problem-title"
              {...register('title')}
              placeholder="Enter problem title (e.g. Merge Intervals)"
              className={`w-full rounded-lg border bg-[#090a0d] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors focus:ring-2 ${
                errors.title
                  ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-zinc-800 focus:border-emerald-500 focus:ring-emerald-500/20'
              }`}
            />
            {errors.title?.message && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Topic */}
          <div>
            <label
              htmlFor="problem-topic"
              className="mb-1.5 flex items-center gap-2 text-xs font-medium text-zinc-300"
            >
              <Tag className="h-3.5 w-3.5 text-cyan-400" />
              Topic
            </label>
            <input
              id="problem-topic"
              {...register('topic')}
              placeholder="Example: Arrays, Strings, Trees"
              className={`w-full rounded-lg border bg-[#090a0d] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors focus:ring-2 ${
                errors.topic
                  ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-zinc-800 focus:border-emerald-500 focus:ring-emerald-500/20'
              }`}
            />
            {errors.topic?.message && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.topic.message}
              </p>
            )}
          </div>

          {/* Difficulty */}
          <div>
            <label
              htmlFor="problem-difficulty"
              className="mb-1.5 flex items-center gap-2 text-xs font-medium text-zinc-300"
            >
              <Gauge className="h-3.5 w-3.5 text-amber-400" />
              Difficulty
            </label>
            <select
              id="problem-difficulty"
              {...register('difficulty')}
              className={`w-full rounded-lg border bg-[#090a0d] px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition-colors focus:ring-2 ${
                errors.difficulty
                  ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-zinc-800 focus:border-emerald-500 focus:ring-emerald-500/20'
              }`}
            >
              <option value="" className="bg-[#12151b] text-zinc-400">
                Select difficulty
              </option>
              <option value="Easy" className="bg-[#12151b] text-emerald-300">
                Easy
              </option>
              <option value="Medium" className="bg-[#12151b] text-amber-300">
                Medium
              </option>
              <option value="Hard" className="bg-[#12151b] text-rose-300">
                Hard
              </option>
            </select>
            {errors.difficulty?.message && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.difficulty.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="problem-description"
                className="flex items-center gap-2 text-xs font-medium text-zinc-300"
              >
                <AlignLeft className="h-3.5 w-3.5 text-cyan-400" />
                Description
              </label>
              <span className="text-xs text-zinc-500 tabular-nums">
                {descriptionLength} chars
              </span>
            </div>
            <textarea
              id="problem-description"
              {...register('description', {
                onChange: (e) => setDescriptionLength(e.target.value.trim().length)
              })}
              rows={5}
              placeholder="Describe the coding problem, constraints, and expected approach..."
              className={`w-full resize-y rounded-lg border bg-[#090a0d] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors focus:ring-2 ${
                errors.description
                  ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-zinc-800 focus:border-emerald-500 focus:ring-emerald-500/20'
              }`}
            />
            {errors.description?.message && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.description.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            Problems added here appear immediately in Practice Problems.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <PlusCircle className="h-4 w-4" />
                Submit Problem
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddProblem

import { useState } from 'react'
import axios from 'axios'
import { Download, Plus, Code2, Loader2, AlertCircle } from 'lucide-react'

const allowedDomains = 'https://jsonplaceholder.typicode.com'

const api = axios.create({
  baseURL: allowedDomains,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL)

  if (url.origin !== allowedDomains) {
    throw new Error('Request to unallowed domain')
  }

  return config
})

const CodingChallenges = () => {
  const [challenges, setChallenges] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // Get challenges
  const getChallenges = async () => {
    setErrorMsg('')
    setLoading(true)
    try {
      const response = await api.get('/posts')
      setChallenges(response.data.slice(0, 10))
    } catch (error) {
      console.error('Error fetching challenges:', error)
      setErrorMsg('Unable to fetch challenges.')
    } finally {
      setLoading(false)
    }
  }

  // Add challenge
  const addChallenge = async () => {
    if (!title.trim()) {
      setErrorMsg('Please enter a challenge title')
      return
    }

    setErrorMsg('')
    try {
      const response = await api.post('/posts', {
        title: title,
        body: 'Coding challenge created in CodeQuest'
      })

      setChallenges([...challenges, response.data])
      setTitle('')
    } catch (error) {
      console.error('Error adding challenge:', error)
      setErrorMsg('Unable to add challenge.')
    }
  }

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Coding Challenges
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage your coding challenges in CodeQuest.
          </p>
        </div>

        <button
          type="button"
          onClick={getChallenges}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:from-blue-500 hover:to-violet-500 transition-all disabled:opacity-60 self-start sm:self-auto"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          Get Challenges
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Enter challenge title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <button
          type="button"
          onClick={addChallenge}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Challenge
        </button>
      </div>

      {challenges.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
          <Code2 className="mx-auto mb-2 h-6 w-6 text-slate-500" />
          Click &quot;Get Challenges&quot; or add a new challenge above.
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {challenges.map((challenge) => (
            <li
              key={challenge.id}
              className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4 hover:border-blue-500/40 transition-colors"
            >
              <h2 className="font-semibold capitalize text-white">
                {challenge.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                {challenge.body}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CodingChallenges

import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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

function PracticeProblems() {
  const [problems, setProblems] = useState(initialProblems)

  useEffect(() => {
    const savedProblems = JSON.parse(
      localStorage.getItem('codequestProblems') || '[]'
    )

    setProblems([...initialProblems, ...savedProblems])
  }, [])

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold">Practice Problems</h1>

        <Link
          to="/add-problem"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Problem
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {problems.map(problem => (
          <TaskCard key={problem.id} {...problem} />
        ))}
      </div>
    </div>
  )
}

export default PracticeProblems
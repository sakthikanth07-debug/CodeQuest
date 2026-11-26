
import React, { useState, useEffect } from 'react'
import TaskCard from '../components/TaskCard'

const initialTasks = [
  {
    id: 1,
    title: 'Two Sum',
    description: 'Find two numbers that add up to the target.',
    difficulty: 'Easy',
    status: 'Solved'
  },
  {
    id: 2,
    title: 'Valid Parentheses',
    description: 'Check whether the brackets are valid.',
    difficulty: 'Medium',
    status: 'Solved'
  },
  {
    id: 3,
    title: 'Longest Substring',
    description: 'Find the longest substring without repeating characters.',
    difficulty: 'Medium',
    status: 'Pending'
  }
]

const Dashboard = ({ activePage }) => {

  // Store tasks using useState
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')

    return savedTasks
      ? JSON.parse(savedTasks)
      : initialTasks
  })

  // Save tasks using useEffect
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Change task status
  const toggleStatus = (id) => {

    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'Solved'
                ? 'Pending'
                : 'Solved'
            }
          : task
      )
    )

  }

  // Calculate solved problems
  const solved = tasks.filter(
    task => task.status === 'Solved'
  ).length

  // Calculate percentage
  const percentage = tasks.length
    ? Math.round((solved / tasks.length) * 100)
    : 0

  return (

    <div className="bg-gray-100 min-h-screen p-4 md:p-6">

      <h1 className="text-3xl font-bold mb-2">
        {activePage}
      </h1>

      <p className="text-gray-600 mb-6">
        Welcome back! Keep learning and improving your coding skills.
      </p>

      {/* Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Problems Solved</h2>
          <p className="text-3xl font-bold text-blue-600">
            {solved}
          </p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Current Streak</h2>
          <p className="text-3xl font-bold text-green-600">
            12 Days
          </p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Total Points</h2>
          <p className="text-3xl font-bold text-purple-600">
            2450
          </p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Global Rank</h2>
          <p className="text-3xl font-bold text-orange-500">
            842
          </p>
        </div>

      </div>

      {/* Daily Goal */}

      <div className="bg-white p-6 rounded-lg shadow mb-8">

        <h2 className="text-xl font-bold mb-3">
          Daily Coding Goal
        </h2>

        <p className="text-gray-600 mb-3">
          You have solved {solved} out of {tasks.length} problems today.
        </p>

        <div className="bg-gray-200 rounded-full h-4">

          <div
            className="bg-blue-600 h-4 rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          ></div>

        </div>

        <p className="text-sm text-gray-500 mt-2">
          {percentage}% Completed
        </p>

      </div>

      {/* Recent Problems */}

      <div>

        <h2 className="text-xl font-bold mb-4">
          Recent Problems
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

          {tasks.map(task => (

            <TaskCard
              key={task.id}
              title={task.title}
              description={task.description}
              difficulty={task.difficulty}
              status={task.status}
              onToggle={() => toggleStatus(task.id)}
            />

          ))}

        </div>

      </div>

    </div>
  )
}

export default Dashboard

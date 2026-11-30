
import React, { useState } from 'react'
import axios from 'axios'

const allowedDomain = 'https://jsonplaceholder.typicode.com'

const api = axios.create({
  baseURL: allowedDomain,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Domain whitelisting
api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL)

  if (url.origin !== allowedDomain) {
    throw new Error('Request to unallowed domain')
  }

  return config
})

function ProblemManager() {

  const [problems, setProblems] = useState([])
  const [title, setTitle] = useState('')
  const [editId, setEditId] = useState(null)

  // GET operation
  const getProblems = async () => {
    try {
      const response = await api.get('/posts')
      setProblems(response.data.slice(0, 10))
    } catch (error) {
      console.error('Error fetching problems:', error)
    }
  }

  // POST operation
  const addProblem = async () => {
    if (!title.trim()) {
      alert('Enter problem title')
      return
    }

    try {
      const response = await api.post('/posts', {
        title: title,
        body: 'Coding problem added to CodeQuest',
        userId: 1
      })

      setProblems([...problems, response.data])
      setTitle('')

    } catch (error) {
      console.error('Error adding problem:', error)
    }
  }

  // PUT operation
  const updateProblem = async () => {
    try {
      const response = await api.put(`/posts/${editId}`, {
        id: editId,
        title: title,
        body: 'Updated coding problem',
        userId: 1
      })

      setProblems(
        problems.map((problem) =>
          problem.id === editId ? response.data : problem
        )
      )

      setTitle('')
      setEditId(null)

    } catch (error) {
      console.error('Error updating problem:', error)
    }
  }

  // Select problem for editing
  const editProblem = (problem) => {
    setTitle(problem.title)
    setEditId(problem.id)
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h1 className="text-3xl font-bold mb-5">
        CodeQuest Problem Manager
      </h1>

      {/* GET */}
      <button
        onClick={getProblems}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Get Problems
      </button>

      {/* Input */}
      <div className="flex flex-col sm:flex-row gap-3 my-5">

        <input
          type="text"
          placeholder="Enter problem title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded-lg flex-1"
        />

        {/* POST */}
        {editId === null ? (
          <button
            onClick={addProblem}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Add Problem
          </button>
        ) : (
          /* PUT */
          <button
            onClick={updateProblem}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg"
          >
            Update Problem
          </button>
        )}

      </div>

      {/* Display problems */}
      <div className="space-y-3">

        {problems.map((problem) => (
          <div
            key={problem.id}
            className="border p-4 rounded-lg flex justify-between items-center gap-3"
          >

            <div>
              <h2 className="font-semibold">
                {problem.title}
              </h2>

              <p className="text-sm text-gray-500">
                ID: {problem.id}
              </p>
            </div>

            <button
              onClick={() => editProblem(problem)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg"
            >
              Edit
            </button>

          </div>
        ))}

      </div>
    </div>
  )
}

export default ProblemManager

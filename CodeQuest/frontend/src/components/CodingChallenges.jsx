
import React, { useState } from 'react'
import axios from 'axios'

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

  // Get challenges
  const getChallenges = async () => {
    try {
      const response = await api.get('/posts')
      setChallenges(response.data.slice(0, 10))
    } catch (error) {
      console.error('Error fetching challenges:', error)
    }
  }

  // Add challenge
  const addChallenge = async () => {
    if (!title.trim()) {
      alert('Please enter a challenge title')
      return
    }

    try {
      const response = await api.post('/posts', {
        title: title,
        body: 'Coding challenge created in CodeQuest'
      })

      setChallenges([...challenges, response.data])
      setTitle('')
    } catch (error) {
      console.error('Error adding challenge:', error)
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-2">
        Coding Challenges
      </h1>

      <p className="text-gray-600 mb-5">
        Manage your coding challenges in CodeQuest.
      </p>

      <button
        onClick={getChallenges}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Get Challenges
      </button>

      <div className="flex flex-col sm:flex-row gap-3 my-5">
        <input
          type="text"
          placeholder="Enter challenge title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded-lg p-3 flex-1"
        />

        <button
          onClick={addChallenge}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Add Challenge
        </button>
      </div>

      <ul className="space-y-3">
        {challenges.map((challenge) => (
          <li
            key={challenge.id}
            className="border p-4 rounded-lg"
          >
            <h2 className="font-semibold capitalize">
              {challenge.title}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {challenge.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CodingChallenges

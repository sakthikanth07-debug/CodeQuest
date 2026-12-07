import React from 'react'

function TaskCard({ title, topic, difficulty, description }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow border">
      <h2 className="text-xl font-bold mb-2">{title}</h2>

      <p className="text-gray-600 mb-3">{description}</p>

      <p className="text-sm text-gray-500 mb-2">
        Topic: {topic}
      </p>

      <span className={`text-sm font-semibold ${
        difficulty === 'Easy'
          ? 'text-green-600'
          : difficulty === 'Medium'
          ? 'text-yellow-600'
          : 'text-red-600'
      }`}>
        {difficulty}
      </span>
    </div>
  )
}

export default TaskCard
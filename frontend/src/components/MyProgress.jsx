import React from 'react'

function MyProgress() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Progress</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Problems Solved</h2>
          <p className="text-3xl font-bold text-blue-600">128</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Current Streak</h2>
          <p className="text-3xl font-bold text-green-600">12 Days</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Total Points</h2>
          <p className="text-3xl font-bold text-purple-600">2450</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mt-6">
        <h2 className="text-xl font-bold mb-4">Daily Coding Goal</h2>

        <p className="text-gray-600 mb-3">
          You have solved 4 out of 6 problems today.
        </p>

        <div className="bg-gray-200 h-4 rounded-full">
          <div className="bg-blue-600 h-4 w-2/3 rounded-full"></div>
        </div>

        <p className="text-sm text-gray-500 mt-2">67% Completed</p>
      </div>
    </div>
  )
}

export default MyProgress
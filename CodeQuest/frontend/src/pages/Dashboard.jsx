import React from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>

      <p className="text-gray-600 mb-6">
        Welcome back! Keep learning and improving your coding skills.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Problems Solved</h2>
          <p className="text-3xl font-bold text-blue-600">128</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Current Streak</h2>
          <p className="text-3xl font-bold text-green-600">12 Days</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Total Points</h2>
          <p className="text-3xl font-bold text-purple-600">2450</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Global Rank</h2>
          <p className="text-3xl font-bold text-orange-500">842</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-3">Quick Actions</h2>

        <div className="flex flex-wrap gap-3">
          <Link to="/practice" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            View Problems
          </Link>

          <Link to="/add-problem" className="bg-green-600 text-white px-4 py-2 rounded-lg">
            Add New Problem
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
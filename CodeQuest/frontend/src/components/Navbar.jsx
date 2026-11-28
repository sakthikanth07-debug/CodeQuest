import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-5 py-4">
      <div className="flex justify-between items-center">
        <Link to="/">
          <h1 className="text-2xl font-bold">CodeQuest</h1>
          <p className="text-xs">
            Smart Coding Practice & Progress Tracking
          </p>
        </Link>

        <div className="hidden sm:flex items-center gap-2">
          <div className="bg-white text-blue-600 rounded-full w-9 h-9 flex items-center justify-center font-bold">
            S
          </div>
          <span>Student</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
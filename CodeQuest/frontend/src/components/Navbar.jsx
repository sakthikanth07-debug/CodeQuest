
import React from 'react'
import { Input } from './ui/input'

function Navbar() {
  return (

    <nav className="bg-blue-600 text-white px-4 md:px-6 py-3">

      <div className="flex flex-wrap justify-between items-center gap-3">

        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold">
            CodeQuest
          </h1>

          <p className="text-xs md:text-sm">
            Smart Coding Practice & Progress Tracking
          </p>
        </div>

        {/* Search */}
        <div className="w-full sm:w-64">
          <Input
            type="text"
            placeholder="Search problems..."
            className="bg-white text-black"
          />
        </div>

        {/* Profile */}
        <div className="hidden md:flex items-center gap-2">
          <div className="bg-white text-blue-600 rounded-full w-9 h-9 flex items-center justify-center font-bold">
            S
          </div>

          <span className="font-medium">
            Student
          </span>
        </div>

      </div>

    </nav>

  )
}

export default Navbar

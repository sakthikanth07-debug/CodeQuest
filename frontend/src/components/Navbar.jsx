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
          <Link to='/login' className='text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300'>
                    Login
          </Link>
          <Link to='/register' className='text-sm font-semibold px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 shadow-md hover:shadow-blue-500/30 transition-all duration-300'>
                    Register
           </Link>
          <span>Student</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
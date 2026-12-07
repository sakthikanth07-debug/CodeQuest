
import React from 'react'
import { NavLink } from 'react-router-dom'

function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Practice Problems', path: '/practice' },
    { name: 'Add Problem', path: '/add-problem' },
    { name: 'My Progress', path: '/progress' },
    { name: 'Leaderboard', path: '/leaderboard' },
    { name: 'Problem Manager', path: '/problems' },
    { name: 'AI Chat', path: '/ai-chat' }
  ]

  return (
    <aside className="bg-gray-800 text-white p-4 md:w-60 md:min-h-screen md:shrink-0">
      <h2 className="text-xl font-bold mb-4">Menu</h2>

      <ul className="flex flex-wrap md:flex-col gap-2">
        {menuItems.map(item => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-gray-700'
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar

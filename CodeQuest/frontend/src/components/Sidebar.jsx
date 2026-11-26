
import React from 'react'

const Sidebar = ({ activePage, setActivePage }) => {

  const menuItems = [
    'Dashboard',
    'Practice Problems',
    'My Progress',
    'Leaderboard',
    'Learning Paths',
    'Settings'
  ]

  return (

    <aside className="bg-gray-800 text-white w-full md:w-60 md:min-h-screen p-4 md:p-5 md:shrink-0">

      <h2 className="text-xl font-bold mb-4">
        Menu
      </h2>

      <ul className="flex flex-wrap md:flex-col gap-2 md:gap-4">

        {menuItems.map(item => (

          <li key={item}>

            <button
              onClick={() => setActivePage(item)}
              className={`px-3 py-2 rounded-md text-sm md:text-base w-full text-left ${
                activePage === item
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-700 hover:text-blue-400'
              }`}
            >
              {item}
            </button>

          </li>

        ))}

      </ul>

    </aside>

  )
}

export default Sidebar

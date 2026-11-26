
import React, { useState } from 'react'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'

function App() {

  const [activePage, setActivePage] = useState('Dashboard')

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="flex flex-col md:flex-row">

        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
        />

        <main className="flex-1 min-w-0">
          <Dashboard activePage={activePage} />
        </main>

      </div>

    </div>

  )
}

export default App

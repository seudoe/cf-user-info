import './App.css'
import { HomePage } from './pages/HomePage'
import { ContestsPage } from './pages/ContestsPage'
import { Problems } from './pages/ProblemsPage'

import { ComparePage } from './pages/ComparePage'

import { Route, Routes } from 'react-router'
import { ChartPage } from './pages/ChartPage'

function App() {

  return (
    <main>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/contests' element={<ContestsPage />} />
        <Route path='/problems' element={<Problems />} />
        <Route path='/compare' element={<ComparePage />} />
        <Route path='/chart' element={<ChartPage />} />
      </Routes>
    </main>
  )
}

export default App

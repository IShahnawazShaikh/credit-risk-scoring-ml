
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar'

import Assessment from './pages/Assessment'
const Analytics = lazy(() => import('./pages/Analytics'))
const Model = lazy(() => import('./pages/Model'))
const About = lazy(() => import('./pages/About'))

function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen bg-surface-main">

        <Navbar />

        <Routes>
          <Route path="/" element={<Assessment />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/model" element={<Model />} />
          <Route path="/about" element={<About />} />
        </Routes>

      </div>

    </BrowserRouter>
  )
}

export default App

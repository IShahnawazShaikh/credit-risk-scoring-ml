import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Navbar from './components/layout/Navbar'
import Assessment from './pages/Assessment'

// Load secondary pages only when users navigate to them.
const Analytics = lazy(() => import('./pages/Analytics'))
const Model = lazy(() => import('./pages/Model'))
const About = lazy(() => import('./pages/About'))

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface-main">

        <Navbar />

        <Suspense
          fallback={
            <div
              role="status"
              aria-label="Loading page"
              className="flex items-center justify-center min-h-[50vh]"
            >
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-lavender border-t-brand-primary" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Assessment />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/model" element={<Model />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Suspense>

      </div>
    </BrowserRouter>
  )
}

export default App
//
// import { ShieldCheck } from 'lucide-react'
//
// function App() {
//   return (
//     <main className="min-h-screen bg-surface-main flex items-center justify-center p-6">
//
//       <div className="bg-white rounded-3xl shadow-panel p-12 text-center">
//
//         <ShieldCheck
//           size={56}
//           className="text-brand-secondary mx-auto mb-6"
//         />
//
//         <h1 className="font-display text-5xl font-bold text-brand-primary">
//           Make smarter
//         </h1>
//
//         <h2 className="font-display text-5xl font-bold text-brand-secondary mt-2">
//           credit decisions
//         </h2>
//
//         <p className="text-ink-secondary mt-6">
//           Machine learning powered credit risk assessment
//         </p>
//
//         <button className="mt-8 bg-brand-primary text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition">
//           Assess Credit Risk
//         </button>
//
//       </div>
//
//     </main>
//   )
// }
//
// export default App





import { BrowserRouter, Routes, Route } from 'react-router-dom'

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

import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { MagneticCursor } from './components/MagneticCursor/MagneticCursor'

const Home = lazy(() => import('./pages/Home'))
const TemplateB = lazy(() => import('./pages/TemplateB'))

export default function App() {
  const location = useLocation()

  return (
    <>
      <MagneticCursor />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <Suspense fallback={null}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path="/platform"
            element={
              <Suspense fallback={null}>
                <TemplateB />
              </Suspense>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  )
}

import { lazy, Suspense, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { CustomCursor } from './components/CustomCursor'
import { Masthead } from './sections/Masthead'
import { Prologue } from './sections/Prologue'
import { Theogony } from './sections/Theogony'
import { Creation } from './sections/Creation'
import { Olympians } from './sections/Olympians'
import { Underworld } from './sections/Underworld'
import { Sagas } from './sections/Sagas'
import { CurseTree } from './features/CurseTree'
import { TrojanWar } from './sections/TrojanWar'
import { AchillesHero } from './sections/AchillesHero'
import { AchillesChoice } from './features/AchillesChoice'
import { Odyssey } from './sections/Odyssey'
import { Heroes } from './sections/Heroes'
import { Sources } from './sections/Sources'
import { BeefWeb } from './features/BeefWeb'
import { useLenis } from './hooks/useLenis'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

const StudyMode = lazy(() => import('./features/StudyMode').then((m) => ({ default: m.StudyMode })))

function App() {
  const reduced = usePrefersReducedMotion()
  const [studyOpen, setStudyOpen] = useState(false)
  useLenis(!reduced)

  return (
    <>
      <CustomCursor />
      <Nav onOpenStudy={() => setStudyOpen(true)} />
      <main>
        <Masthead />
        <Prologue />
        <Theogony />
        <Creation />
        <Olympians />
        <Underworld />
        <Sagas />
        <CurseTree />
        <TrojanWar />
        <AchillesHero />
        <AchillesChoice />
        <Odyssey />
        <Heroes />
        <Sources />
        <BeefWeb />
      </main>
      <Footer />
      <AnimatePresence>
        {studyOpen && (
          <Suspense fallback={null}>
            <StudyMode onClose={() => setStudyOpen(false)} />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  )
}

export default App

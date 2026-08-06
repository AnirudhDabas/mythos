import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { CustomCursor } from './components/CustomCursor'
import { Masthead } from './sections/Masthead'
import { useLenis } from './hooks/useLenis'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

function App() {
  const reduced = usePrefersReducedMotion()
  useLenis(!reduced)

  return (
    <>
      <CustomCursor />
      <Nav onOpenStudy={() => {}} />
      <main>
        <Masthead />
      </main>
      <Footer />
    </>
  )
}

export default App

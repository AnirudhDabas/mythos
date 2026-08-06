import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { CustomCursor } from './components/CustomCursor'
import { useLenis } from './hooks/useLenis'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

function App() {
  const reduced = usePrefersReducedMotion()
  useLenis(!reduced)

  return (
    <>
      <CustomCursor />
      <Nav onOpenStudy={() => {}} />
      <main id="top" className="flex min-h-svh items-center justify-center bg-bone font-display text-4xl text-aegean">
        Mythos
      </main>
      <Footer />
    </>
  )
}

export default App

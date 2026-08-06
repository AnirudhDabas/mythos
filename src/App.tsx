import { Nav } from './components/Nav'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Nav onOpenStudy={() => {}} />
      <main id="top" className="flex min-h-svh items-center justify-center bg-bone font-display text-4xl text-aegean">
        Mythos
      </main>
      <Footer />
    </>
  )
}

export default App

import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SolutionsSection from './components/SolutionsSection'
import Footer from './components/Footer'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'solutions'>(() =>
    window.location.hash === '#solutions' ? 'solutions' : 'home'
  )

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#solutions') {
        setCurrentPage('solutions')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleNavigate = (page: 'home' | 'solutions', hash?: string) => {
    setCurrentPage(page)
    if (page === 'solutions') {
      window.history.pushState(null, '', '#solutions')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.history.pushState(null, '', hash && hash !== '#' ? hash : window.location.pathname)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="bg-background text-on-surface antialiased overflow-x-hidden min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-grow">
        {currentPage === 'solutions' ? (
          <SolutionsSection
            isStandalonePage
            onBackHome={() => handleNavigate('home', '#')}
          />
        ) : (
          <>
            <HeroSection onExploreSolutions={() => handleNavigate('solutions', '#solutions')} />
            <AboutSection />
            {/* <SolutionsSection /> */}
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App

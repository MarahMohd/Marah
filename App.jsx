import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import portfolioData from './data/portfolioData'

export default function App() {
  useEffect(() => {
    document.title = `${portfolioData.name} | Portfolio`
  }, [])

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
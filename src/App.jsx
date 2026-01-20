import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Header from './components/Header'
import Hero from './components/Hero'
import ExcellenceSection from './components/ExcellenceSection'
import PillarsSection from './components/PillarsSection'
import EngineeringSection from './components/EngineeringSection'
import PartnersSection from './components/PartnersSection'
import Footer from './components/Footer'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
      markers: false
    })

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'

    // Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <div className="min-h-screen bg-background-dark">
      <Header />
      <main>
        <Hero />
        <ExcellenceSection />
        <PillarsSection />
        <EngineeringSection />
        <PartnersSection />
      </main>
      <Footer />
    </div>
  )
}


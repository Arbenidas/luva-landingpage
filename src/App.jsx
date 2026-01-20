import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Header from './components/Header'
import Home from './components/Home'
import ProductList from './components/ProductList'
import Footer from './components/Footer'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Wrapper to handle scroll reset on route change
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    // Kill existing ScrollTriggers to avoid conflicts
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    // Re-register defaults
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
      markers: false
    })
  }, [pathname])

  return null
}

export default function App() {
  useEffect(() => {
    // Configure ScrollTrigger defaults initially
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
      markers: false
    })

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-background-dark">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}


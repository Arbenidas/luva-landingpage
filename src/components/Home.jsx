import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Hero from './Hero'
import ExcellenceSection from './ExcellenceSection'
import PillarsSection from './PillarsSection'
import EngineeringSection from './EngineeringSection'
import PartnersSection from './PartnersSection'

export default function Home() {
    useEffect(() => {
        // Refresh ScrollTrigger when component mounts
        ScrollTrigger.refresh()
    }, [])

    return (
        <main>
            <Hero />
            <ExcellenceSection />
            <PillarsSection />
            <EngineeringSection />
            <PartnersSection />
        </main>
    )
}

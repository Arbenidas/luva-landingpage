import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const partners = ['TOYOTA', 'HONDA', 'NISSAN', 'MAZDA']

export default function PartnersSection() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.partner-logo', {
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="py-20 bg-[#080b10] border-t border-b border-white/5"
        >
            <div className="container mx-auto px-6 text-center">
                <p className="text-primary-glow text-xs uppercase tracking-[0.2em] mb-12 font-bold opacity-80">
                    Confianza de los Líderes de la Industria
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 hover:opacity-100 transition-opacity duration-500">
                    {partners.map((partner, index) => (
                        <div
                            key={index}
                            className="partner-logo text-white font-bold text-3xl font-display tracking-tighter hover:text-primary-glow transition-colors cursor-default"
                        >
                            {partner}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

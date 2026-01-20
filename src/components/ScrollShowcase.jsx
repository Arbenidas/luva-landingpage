import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Import the WebP from assets
import scrollWebP from '../assets/ezgif.com-video-to-webp-converter.webp'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollShowcase() {
    const sectionRef = useRef(null)
    const imageRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax and scale effect on the image
            gsap.to('.showcase-image', {
                scale: 1.1,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            })

            // Reveal animation for the section
            gsap.from('.showcase-content', {
                y: 60,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            })

            // Progress bar that fills as you scroll
            gsap.to('.scroll-progress', {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top center',
                    end: 'bottom center',
                    scrub: true
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative py-32 bg-gradient-to-b from-background-dark to-[#0a0d12] overflow-hidden"
        >
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-primary/3 rounded-full blur-[200px] pointer-events-none"></div>

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="showcase-content flex flex-col items-center text-center mb-16">
                    <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
                        <span className="material-symbols-outlined text-primary-glow text-sm">play_circle</span>
                        <span className="text-xs font-bold tracking-[0.15em] uppercase text-primary-glow">
                            Demo Interactivo
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 font-display uppercase">
                        Experiencia en<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary-glow">
                            Movimiento
                        </span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-xl font-light">
                        Desplázate para explorar nuestra plataforma. Cada interacción refleja nuestro compromiso con la precisión.
                    </p>
                </div>

                {/* Scroll Progress Bar */}
                <div className="w-full max-w-4xl mx-auto mb-8">
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="scroll-progress h-full bg-gradient-to-r from-primary to-primary-glow rounded-full origin-left"
                            style={{ transform: 'scaleX(0)' }}
                        ></div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-500 uppercase tracking-widest">
                        <span>Inicio</span>
                        <span>Explorar</span>
                    </div>
                </div>

                {/* WebP Showcase Container */}
                <div
                    ref={imageRef}
                    className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl border border-white/10 overflow-hidden shadow-[0_0_60px_rgba(17,82,212,0.2)] group"
                >
                    {/* Animated WebP Image from assets */}
                    <img
                        src={scrollWebP}
                        alt="Demo interactivo de la plataforma Luva"
                        className="showcase-image w-full h-full object-cover transition-transform duration-700"
                    />

                    {/* Overlay effects */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark/60 via-transparent to-transparent pointer-events-none"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Corner decorations */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary-glow/50"></div>
                    <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary-glow/50"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary-glow/50"></div>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary-glow/50"></div>

                    {/* Play indicator */}
                    <div className="absolute bottom-6 right-6 glass-panel px-4 py-2 rounded-full flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                        <div className="w-2 h-2 rounded-full bg-primary-glow animate-pulse"></div>
                        <span className="text-xs font-bold uppercase tracking-wider text-white">En Reproducción</span>
                    </div>
                </div>

                {/* Stats below the showcase */}
                <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
                    {[
                        { value: '60fps', label: 'Fluidez' },
                        { value: '4K', label: 'Resolución' },
                        { value: '∞', label: 'Iteraciones' }
                    ].map((stat, index) => (
                        <div key={index} className="text-center">
                            <p className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                                {stat.value}
                            </p>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

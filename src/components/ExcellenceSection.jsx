import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Import the WebP from assets
import scrollWebP from '../assets/ezgif.com-video-to-webp-converter.webp'

gsap.registerPlugin(ScrollTrigger)

export default function ExcellenceSection() {
    const sectionRef = useRef(null)
    const videoRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate section title
            gsap.from('.excellence-title', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            })

            // Animate the main image container
            gsap.from('.excellence-image-container', {
                scale: 0.95,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: '.excellence-image-container',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            })

            // Sync video/image with scroll
            const video = videoRef.current
            if (video && video.tagName === 'VIDEO') {
                // For video elements - sync playback with scroll
                video.pause()

                const handleLoadedMetadata = () => {
                    const duration = video.duration

                    ScrollTrigger.create({
                        trigger: '.excellence-image-container',
                        start: 'top 80%',
                        end: 'bottom 20%',
                        scrub: 1,
                        onUpdate: (self) => {
                            const time = self.progress * duration
                            if (!isNaN(time) && isFinite(time)) {
                                video.currentTime = time
                            }
                        }
                    })
                }

                video.addEventListener('loadedmetadata', handleLoadedMetadata)
                if (video.readyState >= 1) {
                    handleLoadedMetadata()
                }
            }

            // Animate floating cards
            gsap.from('.excellence-card-left', {
                x: -50,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: '.excellence-image-container',
                    start: 'top 60%',
                    toggleActions: 'play none none reverse'
                }
            })

            gsap.from('.excellence-card-right', {
                x: 50,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: '.excellence-image-container',
                    start: 'top 60%',
                    toggleActions: 'play none none reverse'
                }
            })

            // Pulsing dots
            gsap.to('.pulse-dot', {
                scale: 1.5,
                opacity: 0.5,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut',
                stagger: 0.3
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative py-32 bg-background-dark border-t border-white/5 overflow-hidden"
        >
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="excellence-title flex flex-col items-center text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 font-display uppercase">
                        Excelencia Deconstruida
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-xl font-light">
                        Cada micra cuenta. Desglosamos la complejidad para ofrecer simplicidad en el rendimiento.
                    </p>
                </div>

                {/* Main Image Container */}
                <div className="excellence-image-container relative w-full aspect-[4/3] md:aspect-[21/9] rounded-3xl border border-white/10 bg-surface-dark/40 overflow-hidden flex items-center justify-center shadow-2xl backdrop-blur-sm">
                    {/* Grid overlay */}
                    <div
                        className="absolute inset-0 z-10 pointer-events-none"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                            backgroundSize: '40px 40px'
                        }}
                    ></div>

                    {/* Scroll-synced WebP/Video */}
                    <div className="relative w-full h-full flex items-center justify-center">
                        <img
                            ref={videoRef}
                            src={scrollWebP}
                            alt="Animación de componentes Luva"
                            className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(17,82,212,0.3)]"
                        />

                        {/* Pulsing dot 1 */}
                        <div className="pulse-dot absolute top-[30%] left-[45%] w-3 h-3 rounded-full bg-primary-glow shadow-[0_0_15px_rgba(76,201,240,0.8)]">
                            <div className="absolute inset-0 rounded-full bg-primary-glow animate-ping opacity-75"></div>
                        </div>
                        {/* Pulsing dot 2 */}
                        <div className="pulse-dot absolute bottom-[40%] right-[35%] w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(17,82,212,0.8)]"></div>
                        {/* Pulsing dot 3 */}
                        <div className="pulse-dot absolute top-[45%] right-[25%] w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] opacity-60"></div>
                    </div>

                    {/* Thermal Card - Left */}
                    <div className="excellence-card-left hidden md:block absolute top-12 left-12 glass-panel p-6 rounded-xl border-l-[3px] border-l-primary-glow neon-border max-w-[240px] transition-transform hover:scale-105 duration-300 z-20">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-primary-glow text-lg">thermostat</span>
                            <h4 className="text-primary-glow text-xs font-bold uppercase tracking-widest">Resistencia Térmica</h4>
                        </div>
                        <p className="text-white text-3xl font-display font-bold">1200°C</p>
                        <p className="text-gray-400 text-xs mt-1 font-medium">Temp. operativa máxima</p>
                    </div>

                    {/* Precision Card - Right */}
                    <div className="excellence-card-right hidden md:block absolute bottom-12 right-12 glass-panel p-6 rounded-xl border-r-[3px] border-r-primary neon-border max-w-[240px] text-right transition-transform hover:scale-105 duration-300 z-20">
                        <div className="flex items-center gap-2 mb-2 justify-end">
                            <h4 className="text-primary text-xs font-bold uppercase tracking-widest">Micro-Tolerancia</h4>
                            <span className="material-symbols-outlined text-primary text-lg">square_foot</span>
                        </div>
                        <p className="text-white text-3xl font-display font-bold">±0.001</p>
                        <p className="text-gray-400 text-xs mt-1 font-medium">Precisión de fabricación</p>
                    </div>

                    {/* ISO Badge */}
                    <div className="absolute top-1/2 right-4 md:right-1/4 translate-x-0 md:translate-x-12 glass-panel py-2 px-4 rounded-full border border-white/10 flex gap-3 items-center shadow-lg hover:bg-white/5 transition-colors cursor-default z-20">
                        <span className="material-symbols-outlined text-primary-glow">verified</span>
                        <div>
                            <p className="text-white text-sm font-bold tracking-wide">Certificado ISO 9001</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

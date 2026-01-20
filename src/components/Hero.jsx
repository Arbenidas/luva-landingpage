import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
    const heroRef = useRef(null)
    const contentRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate hero content on load
            gsap.from('.hero-badge', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            })

            gsap.from('.hero-title', {
                y: 60,
                opacity: 0,
                duration: 1,
                delay: 0.2,
                ease: 'power3.out'
            })

            gsap.from('.hero-subtitle', {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: 0.4,
                ease: 'power3.out'
            })

            gsap.from('.hero-buttons', {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: 0.6,
                ease: 'power3.out'
            })

            gsap.from('.scroll-indicator', {
                y: 20,
                opacity: 0,
                duration: 0.8,
                delay: 1,
                ease: 'power3.out'
            })
        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={heroRef}
            className="relative h-screen min-h-[750px] w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-32"
        >
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-background-dark/60 via-background-dark/40 to-background-dark z-10"></div>
                <div className="absolute inset-0 bg-black/30 z-10"></div>
                <div
                    className="w-full h-full bg-cover bg-center bg-no-repeat transform scale-105"
                    style={{
                        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDfPzPeCaHzmsYVLd_lO0hfopgLIhYq4GtL-9s9Yzm2Mafx0CNlvvL5UOGzQr8zAL6vcqVOZ-zzhQzadYRcYITuP0KIC_gnmAyAc7F3HGammzvhS8IyJUaJi3_njPg3dhCeKY7yKzdulDwK05wzOl67FHoEHfSsxYBXxCklkoya2qGZsXDcb0ETaZzuI3KZJYk4KtUil-R9VPrWm7FHp6C79kr_OFaXBa_PApAwH7usFNCmCHhfwGop2g6j2DGsR0Xi1wbruzCj8-g')"
                    }}
                />
            </div>

            {/* Content */}
            <div
                ref={contentRef}
                className="relative z-20 container mx-auto px-6 flex flex-col items-center text-center gap-8 max-w-5xl"
            >
                {/* Badge */}
                <div className="hero-badge flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-xs font-bold tracking-[0.15em] uppercase text-gray-200">
                        Excelencia en Ingeniería Japonesa
                    </span>
                </div>

                {/* Title */}
                <h1 className="hero-title text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.85] tracking-tight drop-shadow-2xl font-display">
                    PRECISIÓN<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
                        EN MOVIMIENTO
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="hero-subtitle text-lg md:text-2xl text-gray-300 max-w-3xl font-light leading-relaxed mt-2">
                    El corazón del rendimiento. Descubre el futuro de la fiabilidad automotriz con los componentes de vanguardia de Luva.
                </p>

                {/* Buttons */}
                <div className="hero-buttons flex flex-col sm:flex-row gap-6 mt-10 w-full justify-center">
                    <button className="h-14 px-10 rounded-xl bg-primary/20 hover:bg-primary/40 backdrop-blur-md border border-primary/50 text-white text-base font-bold tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(17,82,212,0.3)] hover:shadow-[0_0_35px_rgba(17,82,212,0.5)] flex items-center justify-center gap-3 group">
                        Explorar Tecnología
                        <span className="material-symbols-outlined transition-transform group-hover:translate-x-1 text-sm">
                            arrow_forward
                        </span>
                    </button>
                    <button className="h-14 px-10 rounded-xl glass-button hover:bg-white/10 text-white text-base font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-3 group">
                        <span className="material-symbols-outlined text-2xl group-hover:text-primary transition-colors">
                            play_circle
                        </span>
                        Ver Ensamblaje
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-primary to-transparent animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold mt-2">Desplazar</span>
            </div>
        </section>
    )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
    {
        icon: 'precision_manufacturing',
        title: 'Precisión Automatizada',
        description: 'Líneas de montaje robóticas con 99.9% de precisión.'
    },
    {
        icon: 'engineering',
        title: 'Supervisión Humana',
        description: 'Verificación experta en cada coyuntura crítica.'
    }
]

export default function EngineeringSection() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax effect for images
            gsap.to('.parallax-img-1', {
                yPercent: -15,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            })

            gsap.to('.parallax-img-2', {
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            })

            gsap.to('.parallax-img-3', {
                yPercent: -5,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            })

            // Animate text content
            gsap.from('.engineering-title', {
                x: -50,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                    toggleActions: 'play none none reverse'
                }
            })

            gsap.from('.engineering-description', {
                x: -50,
                opacity: 0,
                duration: 0.8,
                delay: 0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                    toggleActions: 'play none none reverse'
                }
            })

            gsap.from('.feature-item', {
                x: -30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: '.features-list',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="py-32 bg-background-dark relative overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#131b26] to-transparent opacity-60 pointer-events-none"></div>

            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Text Content */}
                    <div className="w-full lg:w-5/12 flex flex-col gap-10 z-10">
                        <h2 className="engineering-title text-4xl md:text-6xl font-bold tracking-tight text-white font-display uppercase leading-tight">
                            Maestría en Ingeniería <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary-glow">
                                en Cada Detalle
                            </span>
                        </h2>

                        <p className="engineering-description text-gray-300 text-lg leading-relaxed font-light">
                            Nuestros talleres no son solo fábricas; son laboratorios de perfección. Nuestros mecánicos e ingenieros trabajan en armonía para asegurar que cada pieza Luva cumpla con los rigurosos estándares de los gigantes automotrices japoneses.
                        </p>

                        {/* Features List */}
                        <div className="features-list flex flex-col gap-8 mt-4">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="feature-item group flex items-start gap-5 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                                >
                                    <div className="w-12 h-12 rounded-full bg-surface-dark flex items-center justify-center border border-white/10 shrink-0 shadow-[0_0_15px_rgba(17,82,212,0.15)] group-hover:shadow-[0_0_20px_rgba(76,201,240,0.4)] transition-all">
                                        <span className="material-symbols-outlined text-primary-glow text-2xl">{feature.icon}</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg uppercase tracking-wide">{feature.title}</h4>
                                        <p className="text-gray-500 text-sm mt-2">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Images Composition */}
                    <div className="w-full lg:w-7/12 relative h-[600px] flex items-center justify-center">
                        {/* Main large image */}
                        <div className="parallax-img-1 absolute top-0 left-0 w-[75%] h-[400px] rounded-2xl overflow-hidden shadow-2xl z-10 border border-white/10 group">
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10"></div>
                            <div
                                className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                style={{
                                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBBH6trUlysckQu6W1Nwc7D8Ws1vLHHbF7WEVEKyXS2AYhsSVnW4xehThKf1vDJUFhuuQiNy4us-wyIIEXVe6GQqVjbK8l3icedPZn1F9iY_RS1XzMrrXN7gxLpdIyULb6vglEuuMRidpxg8MuEZmCZIG9LwLu1lfzBxWiNKENgb_7nBAG-SVI7YNmfkenZ4IadTQYL2yRvZCnhdMHdD7g5RC_VP3k5lbnOQunZH7BkqtGPR2wrPO-Xwen-i3oaztzTX0aFPmUY5YM')"
                                }}
                            ></div>
                        </div>

                        {/* Dashboard image */}
                        <div className="parallax-img-2 absolute bottom-10 right-0 w-[55%] h-[300px] rounded-2xl overflow-hidden shadow-2xl z-20 border border-white/10 shadow-black/50 group">
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10"></div>
                            <div
                                className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                style={{
                                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHiY0hBQSttuaCShg-1oEAIBKnt3n47QySeT-G3zdAgvAIGB2yzWn0jnfGQvw0peyqk6v1Dk9nPgbDxIQejIdn6zqdNFwkbU54xCOxztGX4LhT_mHOmXfq_ueUNKbWZwmB8KTdRErZpivds5CpPJYz5ejIv8_gxjglsp_fw-nSe8EhfmPxIuLmkLGn7IlyBss9tSMLjYv22JgrYHHIgj3ypV-2B-qsEhAYd0zxgEhBH_oz9j1anudDGBoIblIWUcSly6ayrFgaSek')"
                                }}
                            ></div>
                        </div>

                        {/* Warehouse image */}
                        <div className="parallax-img-3 absolute top-[350px] left-[5%] w-[180px] h-[180px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-30 border border-white/20 glass-panel p-2 hidden md:block">
                            <div
                                className="w-full h-full rounded-xl bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-500"
                                style={{
                                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCZptoEz7ax6ywFnJuLZfy3G4eGTL-3sqhusD8yTxitOs7Lt_GoPKI5FVWtF1mnvicBs9q803hrftuCcWEylid1HgAo8yrscKEo31phAuHsLxVz8wPJCo1Ldj7i1J-98RcJClRejYZoLWAnlLM99RA2gj3TRk1gqsBlPNiPNP2lE7Br17fgRinX__DB20xx8kEnWKDQ8vmEHOp3G6XmBV4grl4wsJ10iwEpSNvFzTS53smDrvV3CRI-qtnYqzcVAoQveIE1JsdqaZ0')"
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

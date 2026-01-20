import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const pillarsData = [
    {
        id: 'mision',
        icon: 'flag',
        title: 'Misión',
        subtitle: 'Impulsando el futuro automotriz',
        description: 'Impulsar las máquinas más fiables del mundo mediante fabricación de precisión y dedicación inquebrantable a la excelencia.',
        details: [
            'Fabricación de componentes con tolerancias de micras',
            'Procesos certificados ISO 9001 y IATF 16949',
            'Más de 50 años de experiencia en la industria',
            'Compromiso con la mejora continua'
        ],
        image: '/images/pillar-mission.png',
        stats: { value: '50+', label: 'Años de experiencia' }
    },
    {
        id: 'vision',
        icon: 'visibility',
        title: 'Visión',
        subtitle: 'Construyendo un futuro sostenible',
        description: 'Construyendo un futuro automotriz sostenible con tecnologías ecológicas y soluciones de cadena de suministro eficientes.',
        details: [
            'Inversión en energías renovables',
            'Reducción del 40% en huella de carbono para 2030',
            'Innovación en materiales reciclables',
            'Economía circular en producción'
        ],
        image: '/images/pillar-vision.png',
        stats: { value: '2030', label: 'Meta carbono neutral' }
    },
    {
        id: 'valores',
        icon: 'diamond',
        title: 'Valores',
        subtitle: 'Nuestros principios guía',
        description: 'Integridad en los negocios, artesanía en la producción y seguridad en cada componente que lanzamos al mercado.',
        details: [
            'Integridad y transparencia en cada relación',
            'Excelencia sin compromisos en calidad',
            'Innovación constante y creatividad',
            'Respeto por las personas y el medio ambiente'
        ],
        image: '/images/pillar-values.png',
        stats: { value: '100%', label: 'Compromiso con calidad' }
    }
]

const coreValues = [
    { icon: 'verified', label: 'Integridad', desc: 'Transparencia total' },
    { icon: 'workspace_premium', label: 'Excelencia', desc: 'Sin compromisos' },
    { icon: 'lightbulb', label: 'Innovación', desc: 'Mejora continua' },
    { icon: 'groups', label: 'Colaboración', desc: 'Trabajo en equipo' },
    { icon: 'eco', label: 'Sostenibilidad', desc: 'Futuro verde' },
    { icon: 'security', label: 'Seguridad', desc: 'Prioridad absoluta' }
]

export default function PillarsSection() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate section header
            gsap.from('.pillars-main-header', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            })

            // Animate each pillar block
            gsap.utils.toArray('.pillar-block').forEach((block, index) => {
                gsap.from(block, {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: block,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                })
            })

            // Animate core values
            gsap.from('.core-value-item', {
                y: 40,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: '.core-values-grid',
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
            className="py-32 bg-gradient-to-b from-[#0e141f] to-[#080b10] border-t border-white/5"
        >
            <div className="container mx-auto px-6 max-w-[1400px]">
                {/* Main Header */}
                <div className="pillars-main-header text-center mb-24">
                    <div className="flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6 w-fit mx-auto">
                        <span className="material-symbols-outlined text-primary-glow text-sm">foundation</span>
                        <span className="text-xs font-bold tracking-[0.15em] uppercase text-primary-glow">
                            Nuestra Esencia
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 font-display uppercase">
                        Nuestros Pilares<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary-glow">
                            Fundamentales
                        </span>
                    </h2>
                    <p className="text-gray-400 text-xl font-light max-w-3xl mx-auto">
                        Impulsados por un compromiso con la calidad y la innovación en cada pieza que fabricamos.
                        Nuestros cimientos se construyen sobre tres principios inquebrantables.
                    </p>
                </div>

                {/* Pillar Blocks */}
                <div className="space-y-32">
                    {pillarsData.map((pillar, index) => (
                        <div
                            key={pillar.id}
                            className={`pillar-block grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Image Side */}
                            <div className={`relative group ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                                    <img
                                        src={pillar.image}
                                        alt={pillar.title}
                                        className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    {/* Overlay gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>

                                    {/* Stat badge */}
                                    <div className="absolute bottom-6 left-6 glass-panel px-6 py-4 rounded-xl">
                                        <p className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary-glow">
                                            {pillar.stats.value}
                                        </p>
                                        <p className="text-xs text-gray-400 uppercase tracking-wider">
                                            {pillar.stats.label}
                                        </p>
                                    </div>

                                    {/* Corner decorations */}
                                    <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary-glow/50"></div>
                                    <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary-glow/50"></div>
                                </div>

                                {/* Background glow */}
                                <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl -z-10 opacity-50 group-hover:opacity-70 transition-opacity"></div>
                            </div>

                            {/* Content Side */}
                            <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                                {/* Icon */}
                                <div className="w-16 h-16 glass-icon-bg rounded-xl flex items-center justify-center text-primary-glow mb-6 group-hover:scale-110 transition-transform duration-500 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
                                    <span className="material-symbols-outlined text-3xl relative z-10">{pillar.icon}</span>
                                </div>

                                {/* Title */}
                                <p className="text-primary-glow text-sm font-bold uppercase tracking-widest mb-2">
                                    {pillar.subtitle}
                                </p>
                                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display uppercase tracking-wide">
                                    {pillar.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
                                    {pillar.description}
                                </p>

                                {/* Details List */}
                                <ul className="space-y-4 mb-8">
                                    {pillar.details.map((detail, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="material-symbols-outlined text-primary-glow text-lg mt-1">check_circle</span>
                                            <span className="text-gray-300 font-light">{detail}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <a
                                    href={`#${pillar.id}`}
                                    className="inline-flex items-center gap-2 text-primary-glow hover:text-white font-bold transition-colors uppercase text-sm tracking-widest group"
                                >
                                    Conocer más
                                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1 text-sm">
                                        arrow_forward
                                    </span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Core Values Section */}
                <div className="mt-32 pt-20 border-t border-white/5">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display uppercase">
                            Valores que nos definen
                        </h3>
                        <p className="text-gray-400 font-light max-w-2xl mx-auto">
                            Cada decisión que tomamos está guiada por estos principios fundamentales
                            que dan forma a nuestra cultura empresarial.
                        </p>
                    </div>

                    <div className="core-values-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {coreValues.map((value, index) => (
                            <div
                                key={index}
                                className="core-value-item group text-center p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-2xl text-primary-glow">
                                        {value.icon}
                                    </span>
                                </div>
                                <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-1">
                                    {value.label}
                                </h4>
                                <p className="text-gray-500 text-xs font-light">
                                    {value.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 text-center">
                    <a
                        href="#"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary-light text-white font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1"
                    >
                        <span className="material-symbols-outlined">article</span>
                        Leer Perfil Corporativo Completo
                    </a>
                </div>
            </div>
        </section>
    )
}

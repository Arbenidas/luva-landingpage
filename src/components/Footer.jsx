import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const productLinks = [
    'Componentes de Motor',
    'Sistemas de Transmisión',
    'Soluciones de Frenado',
    'Unidades de Accionamiento Eléctrico'
]

const companyLinks = [
    'Sobre Luva',
    'Sostenibilidad',
    'Carreras',
    'Noticias y Medios'
]

export default function Footer() {
    const footerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.footer-column', {
                y: 40,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            })
        }, footerRef)

        return () => ctx.revert()
    }, [])

    return (
        <footer
            ref={footerRef}
            className="bg-background-dark pt-24 pb-12 border-t border-white/5"
        >
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Logo Column */}
                    <div className="footer-column flex flex-col gap-8">
                        <div className="flex items-center gap-3 text-white">
                            <div className="relative w-8 h-8">
                                <span className="material-symbols-outlined text-4xl text-primary absolute -top-1 -left-1">
                                    settings_motion_mode
                                </span>
                            </div>
                            <h2 className="text-2xl font-bold tracking-tight font-display">LUVA</h2>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-light">
                            Definiendo el futuro de la ingeniería automotriz con precisión japonesa e innovación global.
                        </p>
                        <div className="flex gap-4">
                            {['fb', 'in', 'tw'].map((social, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/5 hover:bg-primary/20 hover:border-primary/30 hover:text-primary text-gray-400 flex items-center justify-center transition-all duration-300"
                                >
                                    <span className="text-sm font-bold">{social}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Products Column */}
                    <div className="footer-column">
                        <h4 className="text-white font-bold mb-8 uppercase tracking-wider text-sm font-display">Productos</h4>
                        <ul className="flex flex-col gap-4 text-sm text-gray-400 font-light">
                            {productLinks.map((link, index) => (
                                <li key={index}>
                                    <a href="#" className="hover:text-primary-glow hover:pl-2 transition-all duration-300">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div className="footer-column">
                        <h4 className="text-white font-bold mb-8 uppercase tracking-wider text-sm font-display">Compañía</h4>
                        <ul className="flex flex-col gap-4 text-sm text-gray-400 font-light">
                            {companyLinks.map((link, index) => (
                                <li key={index}>
                                    <a href="#" className="hover:text-primary-glow hover:pl-2 transition-all duration-300">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CTA Column */}
                    <div className="footer-column">
                        <h4 className="text-white font-bold mb-8 uppercase tracking-wider text-sm font-display">Consultas Comerciales</h4>
                        <div className="flex flex-col gap-6">
                            <p className="text-sm text-gray-400 font-light">¿Buscas un socio de fabricación?</p>
                            <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary text-white text-sm font-bold uppercase tracking-wide transition-all w-full shadow-lg shadow-primary/20 hover:shadow-primary/40">
                                Contactar Ventas
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-600 font-medium">
                    <p>© 2024 Luva Corporation. Todos los derechos reservados.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
                        <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
                        <a href="#" className="hover:text-white transition-colors">Mapa del Sitio</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

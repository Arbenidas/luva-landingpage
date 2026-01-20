import { Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Header() {
    const headerRef = useRef(null)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        if (headerRef.current) {
            gsap.to(headerRef.current, {
                backgroundColor: scrolled ? 'rgba(11, 15, 21, 0.95)' : 'rgba(11, 15, 21, 0.7)',
                duration: 0.3,
                ease: 'power2.out'
            })
        }
    }, [scrolled])

    const navItems = [
        { name: 'Productos', path: '/products' },
        { name: 'Tecnología', path: '#' },
        { name: 'Corporativo', path: '#' },
        { name: 'Inversores', path: '#' }
    ]

    return (
        <header
            ref={headerRef}
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b border-white/5"
            style={{ backgroundColor: 'rgba(11, 15, 21, 0.7)' }}
        >
            <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 text-white">
                    <div className="w-8 h-8 text-primary relative">
                        <div className="absolute inset-0 bg-primary/30 blur-lg rounded-full"></div>
                        <span
                            className="material-symbols-outlined text-4xl relative z-10"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                            settings_motion_mode
                        </span>
                    </div>
                    <h2 className="text-white text-3xl font-bold tracking-tight font-display">LUVA</h2>
                </Link>

                {/* Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`text-sm uppercase tracking-wider font-semibold transition-colors relative group ${location.pathname === item.path ? 'text-white' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {item.name}
                            <span
                                className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                                    }`}
                            ></span>
                        </Link>
                    ))}
                </nav>

                {/* CTA */}
                <div className="flex items-center gap-6">
                    <a href="#" className="hidden sm:block text-gray-300 hover:text-white text-sm font-medium transition-colors">
                        Contáctanos
                    </a>
                    <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-primary/80 backdrop-blur-md hover:bg-primary border border-primary/50 text-white text-sm font-bold uppercase tracking-wide transition-all duration-200 shadow-[0_0_20px_rgba(17,82,212,0.4)] hover:shadow-[0_0_30px_rgba(17,82,212,0.6)]">
                        <span className="truncate">Acceso Socios</span>
                    </button>
                </div>
            </div>
        </header>
    )
}

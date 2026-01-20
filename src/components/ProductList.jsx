import { useState } from 'react'

export default function ProductList() {
    return (
        <div className="pt-[73px] min-h-screen flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[300px] md:h-[400px] w-full overflow-hidden flex items-center">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `linear-gradient(to right, rgba(11, 13, 17, 0.95) 0%, rgba(11, 13, 17, 0.7) 50%, rgba(11, 13, 17, 0.4) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuA-7R4Hhle0LEPEdKr1WwUDNOyUpctcB-7MsyupMkKvtUWGtknrXZMf0iZN3c4vrBrq0hAR1V0HDf-vikGoVeRaXX1TTwE2lp7rXFZHdfVgUgH6g8bTGhAIjWmLfNhjbNVUP9FUaKAjqpL6k37iAI1gWUkv4QUC0szCzj_aJhNwv__QMHIABg-mwXHBlzlYBF_IhkoeN25VeDwnNt0GFRzesxwnM9FkcNoWzd6leYnJ1gsPH-JVjsp0paOZvg3SUCNHwMapB7j9Xx4')`
                    }}
                >
                </div>
                <div className="max-w-[1440px] mx-auto px-6 relative z-10 w-full">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            Ingeniería Japonesa
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 tracking-tight">
                            Piezas de Precisión para <br className="hidden md:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Máximo Rendimiento</span>
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl font-light font-body max-w-xl">
                            Componentes OEM y de alto desempeño certificados para vehículos japoneses de gama alta.
                        </p>
                    </div>
                </div>
            </section>

            {/* Layout Container: Sidebar + Grid */}
            <div className="flex-1 max-w-[1440px] mx-auto w-full px-6 py-10 flex gap-8">
                {/* Filter Sidebar (Desktop) */}
                <aside className="hidden lg:flex flex-col w-64 shrink-0 gap-8">
                    <div className="flex items-center justify-between pb-4 border-b border-[#282e39]">
                        <h3 className="text-xl font-bold text-white tracking-tight">Filtros</h3>
                        <button className="text-xs text-primary hover:text-white transition-colors uppercase font-bold tracking-wide">Limpiar</button>
                    </div>

                    {/* Car Make Filter */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Marca de Vehículo</h4>
                        <div className="flex flex-col gap-2">
                            {['Toyota', 'Nissan', 'Honda', 'Mazda', 'Subaru'].map((brand, index) => (
                                <label key={brand} className="flex items-center gap-3 group cursor-pointer">
                                    <input
                                        defaultChecked={index === 0}
                                        type="checkbox"
                                        className="w-5 h-5 rounded border-[#3b4354] bg-[#1c212c] text-primary focus:ring-offset-0 focus:ring-0 cursor-pointer transition-colors"
                                    />
                                    <span className="text-gray-400 group-hover:text-white transition-colors font-body text-sm">{brand}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Select Inputs */}
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Modelo</label>
                            <select className="w-full bg-[#1c212c] border border-[#282e39] text-gray-300 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5">
                                <option>Seleccionar Modelo</option>
                                <option>Supra</option>
                                <option>GT-R</option>
                                <option>Civic Type R</option>
                                <option>MX-5 Miata</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Año</label>
                            <select className="w-full bg-[#1c212c] border border-[#282e39] text-gray-300 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5">
                                <option>Todos los años</option>
                                <option>2024</option>
                                <option>2023</option>
                                <option>2022</option>
                                <option>2021</option>
                            </select>
                        </div>
                    </div>

                    {/* Price Range */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Rango de Precio</h4>
                        <div className="px-2">
                            <input type="range" min="0" max="1000" className="w-full h-1 bg-[#3b4354] rounded-lg appearance-none cursor-pointer accent-primary" />
                            <div className="flex justify-between mt-2 text-xs text-gray-400 font-mono">
                                <span>$0</span>
                                <span>$1000+</span>
                            </div>
                        </div>
                    </div>

                    {/* Availability */}
                    <div className="flex flex-col gap-3 pt-4 border-t border-[#282e39]">
                        <label className="inline-flex items-center cursor-pointer justify-between">
                            <span className="text-sm font-medium text-gray-300">En Stock</span>
                            <input type="checkbox" defaultChecked value="" className="sr-only peer" />
                            <div className="relative w-9 h-5 bg-[#282e39] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                        <label className="inline-flex items-center cursor-pointer justify-between">
                            <span className="text-sm font-medium text-gray-300">Envío Rápido</span>
                            <input type="checkbox" value="" className="sr-only peer" />
                            <div className="relative w-9 h-5 bg-[#282e39] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>
                </aside>

                {/* Product Grid Area */}
                <main className="flex-1 flex flex-col gap-6">
                    {/* Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
                        <p className="text-gray-400 text-sm"><span className="text-white font-bold">124</span> resultados encontrados para <span className="text-white font-medium">"Toyota"</span></p>
                        <div className="flex items-center gap-3 ml-auto">
                            <span className="text-gray-400 text-sm hidden sm:inline-block">Ordenar por:</span>
                            <div className="relative">
                                <select className="bg-[#1c212c] text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 pr-8 border border-[#282e39] appearance-none cursor-pointer">
                                    <option>Relevancia</option>
                                    <option>Precio: Menor a Mayor</option>
                                    <option>Precio: Mayor a Menor</option>
                                    <option>Más Populares</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                                    <span className="material-symbols-outlined text-sm">expand_more</span>
                                </div>
                            </div>
                            {/* Mobile Filter Toggle */}
                            <button className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-[#1c212c] border border-[#282e39] text-white hover:bg-[#282e39]">
                                <span className="material-symbols-outlined">filter_list</span>
                            </button>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {/* Product Card 1 */}
                        <div className="group bg-[#151921] border border-[#282e39] rounded-xl overflow-hidden hover:border-primary hover:shadow-glow-hover transition-all duration-300 flex flex-col h-full relative">
                            <div className="relative w-full pt-[75%] bg-[#1c212c] overflow-hidden">
                                <span className="absolute top-3 left-3 z-10 bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-wide flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[12px]">verified</span>
                                    Calidad Certificada
                                </span>
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCm4zFU5s5DhUDl7g0zHBysN_VPyEpt4B46ypEvgsj-7mWdnrnDw9Tz0KDXciwvxWxhXuBuHggUQjjZA_PJRImsMXhFzXZhASCPWeBvOP_2WK2gMNOdsDafzzmAAgNf7hAzSHUY8sUoReI2v1gDU4p-3H-zM6hp2vILXhuk48gOZYXkvVmY_B1nDPDimz39oRtRSdHow_RBurO2u23AuueX3bXiLwo_TaeEIxVz563e8JyUzi17ElnLF2si9hZlFpjCUs2z92tIVCs" alt="Turbocharger" className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                                <button className="absolute bottom-3 right-3 bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg transform translate-y-2 group-hover:translate-y-0 duration-300">
                                    <span className="material-symbols-outlined text-[20px]">favorite</span>
                                </button>
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-2">
                                    <span className="text-xs text-gray-500 font-mono mb-1 block">Toyota Supra MK4</span>
                                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Turbocharger OEM Serie-T</h3>
                                </div>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#282e39]">
                                    <div className="flex flex-col">
                                        <span className="text-gray-400 text-xs line-through">$1,250.00</span>
                                        <span className="text-2xl font-bold text-gray-100 tracking-tight">$985.00</span>
                                    </div>
                                    <button className="bg-[#282e39] hover:bg-primary text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 group/btn">
                                        Ver Detalles
                                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Card 2 */}
                        <div className="group bg-[#151921] border border-[#282e39] rounded-xl overflow-hidden hover:border-primary hover:shadow-glow-hover transition-all duration-300 flex flex-col h-full relative">
                            <div className="relative w-full pt-[75%] bg-[#1c212c] overflow-hidden">
                                <span className="absolute top-3 left-3 z-10 bg-green-900/80 backdrop-blur-sm text-green-300 text-[10px] font-bold px-2 py-1 rounded border border-green-500/20 uppercase tracking-wide">
                                    En Stock
                                </span>
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8B9q0-rv5E_O-FvQKd4Mb2CygBHDu5rqVFTNJi-DfL3wtRcJvZr5AI2faKxyztO3KnScru7vQebz1IjRJAr8wjTWL4zhUS4j4FcrCaC0cAn1yBMVvFodrKZAepsgrhmCqJCWAb8ruhv48B5UZegFrgRj06kM7W2phx2QqAvM9KJ4xHcDU5RrIugpOfepCwQl81qe-QFgdt5cs2z7HdiosidzjjHIO-MOJ5qbAaHRZz-c-tVm7JDDSECwpYaooNiWfPx8__VLhRqU" alt="Brake Kit" className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-2">
                                    <span className="text-xs text-gray-500 font-mono mb-1 block">Nissan GT-R R35</span>
                                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Kit de Frenos Cerámicos Brembo</h3>
                                </div>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#282e39]">
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-bold text-gray-100 tracking-tight">$3,450.00</span>
                                    </div>
                                    <button className="bg-[#282e39] hover:bg-primary text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 group/btn">
                                        Ver Detalles
                                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Card 3 */}
                        <div className="group bg-[#151921] border border-[#282e39] rounded-xl overflow-hidden hover:border-primary hover:shadow-glow-hover transition-all duration-300 flex flex-col h-full relative">
                            <div className="relative w-full pt-[75%] bg-[#1c212c] overflow-hidden">
                                <span className="absolute top-3 left-3 z-10 bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-wide flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[12px]">verified</span>
                                    Calidad Certificada
                                </span>
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAhrzZdpx2DOoyv3rFAKc211rgwTNkNaswy2RrYJ7RQOToNeDN-PyQAex-Q_CNkP-2VMIJ5pgyCi_kBYQjiht3GyMRHlcXPHMKPJOA7hRnM0U4jqwJOTlsojKopKMcmSh7s406YuAZEiF9I-6VkqprUo1wuqXdYYGAP_L8P-f_vJgUVpnXYA7vLJIA4m53XNIKDh7aXi_Syj14fWQ8iGMKlgq6yOzK_2c0_l0t_p-sd1lznMU6AIbksvpbP9H-MOqLEdCP053dHh0" alt="Suspension" className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-2">
                                    <span className="text-xs text-gray-500 font-mono mb-1 block">Honda Civic Type R</span>
                                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Suspensión Coilover Ajustable</h3>
                                </div>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#282e39]">
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-bold text-gray-100 tracking-tight">$1,890.00</span>
                                    </div>
                                    <button className="bg-[#282e39] hover:bg-primary text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 group/btn">
                                        Ver Detalles
                                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Card 4 */}
                        <div className="group bg-[#151921] border border-[#282e39] rounded-xl overflow-hidden hover:border-primary hover:shadow-glow-hover transition-all duration-300 flex flex-col h-full relative">
                            <div className="relative w-full pt-[75%] bg-[#1c212c] overflow-hidden">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhd_F90BLWS2y9oVwTJd25AZ7m6EYPxpWvyCUJIQ3JfmRcSGi_bndvhkhto1NdXye9lEUqxJ5sSH0VUCMjuwI_jNV1otgL-wt6Cg37LypSzQxhACT0F4PQ-4__4WgPQ5RB0-MSF9J5KqeoPFLtY2yIPhKDYcnQmO2g-eL0ndKCz1vjV3tUX1edLESkFA6uyWU6KV2vxisLBzWHqLktIjmZhs6Y7_GOnxGJy7pf-6st1DQCyWFNwiWzeLTO5n881hPtrfWwciK0WI8" alt="Pistons" className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-2">
                                    <span className="text-xs text-gray-500 font-mono mb-1 block">Subaru WRX STI</span>
                                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Set de Pistones Forjados</h3>
                                </div>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#282e39]">
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-bold text-gray-100 tracking-tight">$750.00</span>
                                    </div>
                                    <button className="bg-[#282e39] hover:bg-primary text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 group/btn">
                                        Ver Detalles
                                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Card 5 */}
                        <div className="group bg-[#151921] border border-[#282e39] rounded-xl overflow-hidden hover:border-primary hover:shadow-glow-hover transition-all duration-300 flex flex-col h-full relative">
                            <div className="relative w-full pt-[75%] bg-[#1c212c] overflow-hidden">
                                <span className="absolute top-3 left-3 z-10 bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-wide flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[12px]">verified</span>
                                    Calidad Certificada
                                </span>
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBI-j9iB9u_fvZ1mWpY7bFgE7tFux4iObs84t9bb2e89vKw5QCOLa4jO3xPbxWi6D8DsGVtzFQn6h44Lljc9LI4gYorP9fH7yMZBcgiBOaj5wIHbZDpo4xNXR3PX1yY7yiudHiUvGy2CKwd9P-GyJJBUtmUsOIAAP0HN6RFeNyRZPEIE1xc_bHQIqxthOpl6N9o3-IrvHNUVrGz52Tr9nuy-5OfbME4Bn0yIjmf-UfK8HNOxpbY3gQAVZBhdYefd4sfynCex0kka1k" alt="Intake" className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-2">
                                    <span className="text-xs text-gray-500 font-mono mb-1 block">Mazda RX-7</span>
                                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Sistema de Admisión de Carbono</h3>
                                </div>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#282e39]">
                                    <div className="flex flex-col">
                                        <span className="text-gray-400 text-xs line-through">$620.00</span>
                                        <span className="text-2xl font-bold text-gray-100 tracking-tight">$540.00</span>
                                    </div>
                                    <button className="bg-[#282e39] hover:bg-primary text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 group/btn">
                                        Ver Detalles
                                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Card 6 */}
                        <div className="group bg-[#151921] border border-[#282e39] rounded-xl overflow-hidden hover:border-primary hover:shadow-glow-hover transition-all duration-300 flex flex-col h-full relative">
                            <div className="relative w-full pt-[75%] bg-[#1c212c] overflow-hidden">
                                <span className="absolute top-3 left-3 z-10 bg-yellow-900/80 backdrop-blur-sm text-yellow-300 text-[10px] font-bold px-2 py-1 rounded border border-yellow-500/20 uppercase tracking-wide">
                                    Pocas Unidades
                                </span>
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgn2Ntbe717d4u0xIOMGYiHMxOoo52w_uk456QhYURicnQ4dBaV0sDWMhxkWM5JTc7jti1u7Tpnd_DuVcgoYHRBwjHvHzD-ulA04hi-Z7qGWuVrSAqv-SbA3z4-ZS3EupSysm9yR2CxhLK-mzK_kQMYAlchcpOPpuQtO-HIxwjP8Eabs4XTuHAYJKS-z3HD7o9fundr4UR77TJa7aXTfOFSjeGMEIMG2qRXP22YlEu86BAj1hv_73j0yBDxdlWUXcJE7MZxPdnv-E" alt="Exhaust" className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-2">
                                    <span className="text-xs text-gray-500 font-mono mb-1 block">Toyota GT86 / BRZ</span>
                                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Escape Cat-back Titanio</h3>
                                </div>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#282e39]">
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-bold text-gray-100 tracking-tight">$1,150.00</span>
                                    </div>
                                    <button className="bg-[#282e39] hover:bg-primary text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 group/btn">
                                        Ver Detalles
                                        <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center mt-8 gap-2">
                        <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#1c212c] text-gray-400 hover:text-white hover:bg-[#282e39] transition-colors disabled:opacity-50">
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-white font-bold shadow-glow">
                            1
                        </button>
                        <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#1c212c] text-gray-400 hover:text-white hover:bg-[#282e39] transition-colors">
                            2
                        </button>
                        <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#1c212c] text-gray-400 hover:text-white hover:bg-[#282e39] transition-colors">
                            3
                        </button>
                        <span className="flex items-center justify-center w-10 h-10 text-gray-500">...</span>
                        <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#1c212c] text-gray-400 hover:text-white hover:bg-[#282e39] transition-colors">
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </main>
            </div>
        </div>
    )
}

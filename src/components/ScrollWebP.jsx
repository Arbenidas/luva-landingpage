import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollWebP({ src, alt = "Scroll animation" }) {
    const containerRef = useRef(null)
    const videoRef = useRef(null)

    useEffect(() => {
        const video = videoRef.current
        const container = containerRef.current

        if (!video || !container) return

        // Wait for video metadata to load
        const handleLoadedMetadata = () => {
            const duration = video.duration

            // Create ScrollTrigger to scrub through video
            const scrollTrigger = ScrollTrigger.create({
                trigger: container,
                start: 'top center',
                end: 'bottom center',
                scrub: 1,
                onUpdate: (self) => {
                    // Set video time based on scroll progress
                    const time = self.progress * duration
                    if (!isNaN(time) && isFinite(time)) {
                        video.currentTime = time
                    }
                }
            })

            return () => scrollTrigger.kill()
        }

        video.addEventListener('loadedmetadata', handleLoadedMetadata)

        // If already loaded
        if (video.readyState >= 1) {
            handleLoadedMetadata()
        }

        return () => {
            video.removeEventListener('loadedmetadata', handleLoadedMetadata)
        }
    }, [])

    return (
        <div
            ref={containerRef}
            className="relative w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
        >
            <video
                ref={videoRef}
                src={src}
                muted
                playsInline
                preload="auto"
                className="w-full h-auto"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark/50 to-transparent pointer-events-none"></div>
        </div>
    )
}

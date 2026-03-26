import { useState, useEffect, useCallback } from 'react'
import { Icon } from '@iconify/react'

export default function Hero() {
  const [pulsingCard, setPulsingCard] = useState(-1)

  const triggerRandomPulse = useCallback(() => {
    setPulsingCard((prev) => {
      let next
      do { next = Math.floor(Math.random() * 6) } while (next === prev)
      return next
    })
    // Clear after animation ends
    setTimeout(() => setPulsingCard(-1), 1200)
  }, [])

  useEffect(() => {
    // Start after initial scale-in finishes
    const startDelay = setTimeout(() => {
      triggerRandomPulse()
      const interval = setInterval(triggerRandomPulse, 2500)
      return () => clearInterval(interval)
    }, 1200)
    const interval = setInterval(triggerRandomPulse, 2500)
    return () => { clearTimeout(startDelay); clearInterval(interval) }
  }, [triggerRandomPulse])

  const pulse = (id) => pulsingCard === id ? 'hero-pulse' : ''
  return (
    <main className="w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-8 pb-20 lg:flex lg:gap-16 items-center">
      {/* Left Content */}
      <div className="lg:w-[40%] flex flex-col justify-center mb-16 lg:mb-0">
        <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-medium tracking-tight mb-8 text-gray-900">
          Smart talent <br /> acquisition &amp; <br /> workforce.
        </h1>

        <p className="text-gray-500 text-lg leading-relaxed max-w-md mb-10 font-normal">
          At LEGAFORCE, we transform recruitment into a technology-driven, efficient, and data-powered talent ecosystem.
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* CTA Button */}
          <a href="#contact" className="group bg-[#005376] text-white pl-6 pr-2 py-2 rounded-full flex items-center gap-4 transition-transform hover:scale-105 shadow-sm">
            <span className="font-normal text-sm">Partner with us</span>
            <div className="bg-white text-[#005376] rounded-full p-2 group-hover:translate-x-1 transition-transform flex items-center justify-center">
              <Icon icon="solar:arrow-right-linear" className="text-sm" />
            </div>
          </a>

          {/* Avatars */}
          <div className="flex items-center -space-x-3">
            <img className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Avatar 1" />
            <img className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="Avatar 2" />
            <img className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Avatar 3" />
            <div className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] bg-[#E6F0F5] flex items-center justify-center text-xs font-medium text-[#005376]">
              +5k
            </div>
          </div>
        </div>
      </div>

      {/* Right Grid */}
      <div className="lg:w-[60%] grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Column 1 */}
        <div className="flex flex-col gap-5 pt-8 md:pt-12 hero-card">
          {/* Image Card */}
          <div className={`relative group h-[340px] w-full rounded-3xl overflow-hidden bg-gray-200 ${pulse(0)}`}>
            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Engineer" />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm py-2 px-3 rounded-2xl shadow-lg flex items-center gap-2">
              <div className="flex flex-col">
                <span className="text-xs font-medium text-gray-900 flex items-center gap-1 tracking-tight">
                  David <Icon icon="solar:check-circle-bold" className="text-xs text-[#005376]" />
                </span>
                <span className="text-xs text-gray-500 font-normal">Civil Engineer</span>
              </div>
            </div>
          </div>

          {/* Blue Card */}
          <div className={`bg-[#E6F0F5] rounded-3xl p-6 flex flex-col justify-center min-h-[220px] ${pulse(1)}`}>
            <h3 className="text-xl font-medium text-[#005376] mb-3 tracking-tight">AI Screening</h3>
            <p className="text-xs text-[#005376]/80 leading-relaxed font-normal">
              Automated candidate matching and digital skill assessments to find the perfect operational fit.
            </p>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-5 hero-card">
          {/* Dark Azure Card */}
          <div className={`bg-gradient-to-br from-[#005376] to-[#003d57] rounded-3xl p-6 flex flex-col justify-center min-h-[220px] ${pulse(2)}`}>
            <h3 className="text-xl font-medium text-white mb-3 tracking-tight">Global <br /> Network</h3>
            <p className="text-xs text-blue-100/80 leading-relaxed font-normal">
              Connecting businesses with vetted professionals locally and overseas with ease.
            </p>
          </div>

          {/* Image Card */}
          <div className={`relative group h-[340px] w-full rounded-3xl overflow-hidden bg-gray-200 ${pulse(3)}`}>
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Corporate" />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm py-2 px-3 rounded-2xl shadow-lg flex items-center gap-2">
              <div className="flex flex-col">
                <span className="text-xs font-medium text-gray-900 flex items-center gap-1 tracking-tight">
                  Sarah <Icon icon="solar:check-circle-bold" className="text-xs text-[#e38433]" />
                </span>
                <span className="text-xs text-gray-500 font-normal">Tech Lead</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-5 pt-8 md:pt-4 hero-card">
          {/* Image Card */}
          <div className={`relative group h-[260px] w-full rounded-3xl overflow-hidden bg-gray-200 ${pulse(4)}`}>
            <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Team" />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm py-2 px-3 rounded-2xl shadow-lg flex items-center gap-2">
              <div className="flex flex-col">
                <span className="text-xs font-medium text-gray-900 flex items-center gap-1 tracking-tight">
                  Miguel <Icon icon="solar:check-circle-bold" className="text-xs text-[#005376]" />
                </span>
                <span className="text-xs text-gray-500 font-normal">Logistics Manager</span>
              </div>
            </div>
          </div>

          {/* Orange Card */}
          <div className={`bg-[#e38433] relative overflow-hidden rounded-3xl p-6 flex flex-col justify-center flex-grow min-h-[300px] ${pulse(5)}`}>
            {/* Abstract Curves */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-[20px] border-white/20 rounded-full"></div>
            <div className="absolute top-10 -right-20 w-40 h-40 border-[20px] border-white/20 rounded-full"></div>

            <div className="relative z-10 mt-auto">
              <p className="text-lg font-medium text-white leading-snug tracking-tight">
                Comprehensive visa guidance and end-to-end deployment monitoring.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

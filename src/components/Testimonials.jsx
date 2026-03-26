import { Icon } from '@iconify/react'

const testimonials = [
  {
    quote: 'LEGAFORCE transformed our hiring process. We went from a 3-month recruitment cycle to deploying qualified engineers in just 4 weeks. Their AI screening saved us hundreds of hours.',
    name: 'Ahmed Al-Rashid',
    role: 'HR Director, Al Futtaim Group',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
  {
    quote: 'The quality of candidates we received was exceptional. Every worker was pre-vetted, documented, and deployment-ready. LEGAFORCE is our go-to manpower partner in the region.',
    name: 'Sarah Mendez',
    role: 'Operations Manager, Petrofac',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
  {
    quote: 'Their global network and ethical approach set them apart. We needed 200 hospitality staff for a new resort — they delivered ahead of schedule with zero compliance issues.',
    name: 'James Okonkwo',
    role: 'Talent Acquisition Lead, Marriott KSA',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="w-full bg-[#FDFBF7] py-24 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left heading */}
          <div className="lg:w-1/3 lg:sticky lg:top-12">
            <p className="text-xs text-[#e38433] font-medium tracking-widest uppercase mb-4">Testimonials</p>
            <h2 className="text-4xl font-medium tracking-tight text-gray-900 mb-6">What our partners say</h2>
            <p className="text-lg text-gray-500 font-normal leading-relaxed mb-8">
              Trusted by industry leaders across the Middle East, Asia, and beyond.
            </p>
            <div className="relative rounded-2xl overflow-hidden h-[240px]">
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Business handshake" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#005376]/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-white text-xs font-medium">500+ satisfied partners</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right testimonial cards */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className={`p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col ${i === 0 ? 'bg-[#005376] md:col-span-2 text-white' : 'bg-white'}`}>
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Icon key={j} icon="solar:star-bold" className={`text-sm ${i === 0 ? 'text-[#e38433]' : 'text-[#e38433]'}`} />
                  ))}
                </div>
                <p className={`text-sm leading-relaxed font-normal mb-6 flex-grow ${i === 0 ? 'text-blue-50' : 'text-gray-500'}`}>
                  &quot;{t.quote}&quot;
                </p>
                <div className="flex items-center gap-3 pt-5 border-t border-gray-100/20">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className={`text-sm font-medium tracking-tight ${i === 0 ? 'text-white' : 'text-gray-900'}`}>{t.name}</p>
                    <p className={`text-xs font-normal ${i === 0 ? 'text-blue-100/60' : 'text-gray-400'}`}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

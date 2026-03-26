import { Icon } from '@iconify/react'

const cards = [
  { icon: 'solar:bolt-linear', title: 'Automated Tech', desc: 'Faster sourcing, accurate matching, and digital assessments powered by AI.', iconBg: 'bg-[#E6F0F5]', iconColor: 'text-[#005376]' },
  { icon: 'solar:rocket-linear', title: 'High-Efficiency Pipeline', desc: 'Pre-qualified candidates ready for rapid deployment across industries.', iconBg: 'bg-[#FDECDA]', iconColor: 'text-[#e38433]' },
  { icon: 'solar:chart-square-linear', title: 'Data-Driven Hiring', desc: 'Verified skill profiles and deep competency insights for smarter decisions.', iconBg: 'bg-[#E6F0F5]', iconColor: 'text-[#005376]' },
  { icon: 'solar:earth-linear', title: 'Global Network Access', desc: 'Trusted international manpower channels spanning multiple continents.', iconBg: 'bg-[#FDECDA]', iconColor: 'text-[#e38433]' },
  { icon: 'solar:shield-check-linear', title: 'Ethical & Compliant', desc: 'POEA/DMW-aligned, fair recruitment principles upheld at every step.', iconBg: 'bg-[#E6F0F5]', iconColor: 'text-[#005376]' },
  { icon: 'solar:users-group-two-rounded-linear', title: 'Human + Technology', desc: 'Tech efficiency paired with real human vetting, empathy, and care.', iconBg: 'bg-[#FDECDA]', iconColor: 'text-[#e38433]' },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="w-full bg-[#F9FAFB] border-y border-gray-100 py-24 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-xs text-[#e38433] font-medium tracking-widest uppercase mb-4">Why Choose Us</p>
          <h2 className="text-4xl font-medium tracking-tight text-gray-900 mb-4">Why Choose LEGAFORCE</h2>
          <p className="text-lg text-gray-500 font-normal">Build your workforce with speed, precision, and innovation.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Featured image card spanning left column on large */}
          <div className="relative rounded-3xl overflow-hidden min-h-[320px] lg:row-span-2">
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Team working" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#005376]/80 via-[#005376]/30 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-medium mb-3">
                <Icon icon="solar:star-bold" className="text-[#e38433]" /> Trusted by 500+ employers
              </div>
              <h3 className="text-2xl font-medium text-white tracking-tight mb-2">Building careers that matter</h3>
              <p className="text-sm text-white/80 font-normal leading-relaxed">We connect exceptional talent with world-class opportunities, creating lasting impact across industries and borders.</p>
            </div>
          </div>

          {/* Cards grid right side */}
          {cards.slice(0, 2).map((card) => (
            <div key={card.title} className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className={`w-10 h-10 mb-4 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon icon={card.icon} className="text-xl" />
              </div>
              <h4 className="text-lg font-medium tracking-tight text-gray-900 mb-2">{card.title}</h4>
              <p className="text-sm text-gray-500 font-normal">{card.desc}</p>
            </div>
          ))}
          {cards.slice(2, 4).map((card) => (
            <div key={card.title} className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className={`w-10 h-10 mb-4 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon icon={card.icon} className="text-xl" />
              </div>
              <h4 className="text-lg font-medium tracking-tight text-gray-900 mb-2">{card.title}</h4>
              <p className="text-sm text-gray-500 font-normal">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom row - remaining cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.slice(4).map((card) => (
            <div key={card.title} className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className={`w-10 h-10 mb-4 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon icon={card.icon} className="text-xl" />
              </div>
              <h4 className="text-lg font-medium tracking-tight text-gray-900 mb-2">{card.title}</h4>
              <p className="text-sm text-gray-500 font-normal">{card.desc}</p>
            </div>
          ))}
          {/* Image accent card */}
          <div className="relative rounded-3xl overflow-hidden min-h-[200px]">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Diverse team" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#e38433]/70 to-transparent"></div>
            <div className="absolute bottom-5 left-5">
              <p className="text-white text-lg font-medium tracking-tight">Global talent,<br />local impact.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

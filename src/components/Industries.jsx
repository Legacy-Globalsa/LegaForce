import { Icon } from '@iconify/react'

const industries = [
  { icon: 'solar:buildings-linear', label: 'Construction & Eng.' },
  { icon: 'solar:gas-station-linear', label: 'Oil, Gas & Energy' },
  { icon: 'solar:cup-hot-linear', label: 'Hospitality & F&B' },
  { icon: 'solar:heart-pulse-linear', label: 'Healthcare Support' },
  { icon: 'solar:cart-linear', label: 'Retail & Customer Service' },
  { icon: 'solar:laptop-minimalistic-linear', label: 'Smart Tech & ICT' },
  { icon: 'solar:box-linear', label: 'Logistics & Warehousing' },
]

// Duplicate array for seamless loop
const doubled = [...industries, ...industries]

export default function Industries() {
  return (
    <section id="industries" className="w-full bg-white py-14 border-y border-gray-100 overflow-hidden">
      <p className="text-gray-400 text-sm mb-10 text-center font-normal uppercase tracking-widest px-6">
        Specialized talent across key global industries
      </p>

      <div className="relative w-full">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Marquee track */}
        <div className="animate-marquee flex items-center gap-12 w-max">
          {doubled.map((item, i) => (
            <div
              key={`${item.label}-${i}`}
              className="flex items-center gap-2.5 font-medium text-base tracking-tight text-gray-600 hover:text-[#005376] transition-colors cursor-default shrink-0 select-none"
            >
              <Icon icon={item.icon} className="text-xl" />
              <span>{item.label}</span>
              {/* Separator dot */}
              <span className="ml-10 w-1.5 h-1.5 rounded-full bg-gray-200"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

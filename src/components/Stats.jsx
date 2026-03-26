import { Icon } from '@iconify/react'

const stats = [
  { value: '5,000+', label: 'Candidates Deployed', icon: 'solar:users-group-two-rounded-linear', color: 'text-[#005376]' },
  { value: '500+', label: 'Partner Employers', icon: 'solar:buildings-linear', color: 'text-[#e38433]' },
  { value: '12+', label: 'Countries Served', icon: 'solar:earth-linear', color: 'text-[#005376]' },
  { value: '98%', label: 'Client Satisfaction', icon: 'solar:like-linear', color: 'text-[#e38433]' },
]

export default function Stats() {
  return (
    <section className="w-full bg-[#005376] py-20 px-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#e38433]/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/2"></div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <Icon icon={stat.icon} className="text-2xl text-white" />
              </div>
              <p className="text-4xl lg:text-5xl font-medium text-white tracking-tight mb-2">{stat.value}</p>
              <p className="text-sm text-blue-100/70 font-normal">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

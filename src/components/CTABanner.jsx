import { Icon } from '@iconify/react'

export default function CTABanner() {
  return (
    <section className="w-full py-24 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="relative rounded-[32px] overflow-hidden min-h-[400px] flex items-center">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80"
            className="absolute inset-0 w-full h-full object-cover"
            alt="Modern office"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#005376]/95 via-[#005376]/80 to-[#005376]/40"></div>

          {/* Content */}
          <div className="relative z-10 px-10 md:px-16 py-16 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/10 px-4 py-2 rounded-full text-xs font-medium mb-6">
              <Icon icon="solar:star-bold" className="text-[#e38433]" />
              Ready to scale your workforce?
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white tracking-tight mb-6 leading-tight">
              Start building your <br />dream team today.
            </h2>
            <p className="text-blue-100/70 text-base font-normal leading-relaxed mb-10 max-w-lg">
              Whether you need 10 skilled workers or 1,000, our smart recruitment system and global network are ready to deliver results — fast and ethically.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="group bg-[#e38433] text-white pl-6 pr-2 py-2.5 rounded-full flex items-center gap-4 hover:bg-[#d07528] transition-all shadow-lg">
                <span className="font-normal text-sm">Get started now</span>
                <div className="bg-white text-[#e38433] rounded-full p-2 group-hover:translate-x-1 transition-transform">
                  <Icon icon="solar:arrow-right-linear" className="text-sm" />
                </div>
              </a>
              <a href="#system" className="text-white border border-white/20 px-6 py-2.5 rounded-full text-sm font-normal hover:bg-white/10 transition-all flex items-center gap-2 justify-center">
                <Icon icon="solar:play-circle-linear" className="text-lg" />
                See how it works
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

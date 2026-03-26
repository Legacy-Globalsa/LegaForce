import { Icon } from '@iconify/react'

export default function Expertise() {
  return (
    <section id="expertise" className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-24">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        <div className="lg:w-1/3 sticky top-12">
          <h2 className="text-4xl font-medium tracking-tight text-gray-900 mb-6">Our Expertise</h2>
          <p className="text-lg text-gray-500 font-normal leading-relaxed mb-6">
            We don&apos;t just recruit talent — we engineer smarter workforce solutions powered by innovation and automation.
          </p>
          <div className="bg-[#FDFBF7] border border-gray-100 p-6 rounded-2xl shadow-sm">
            <p className="text-xs text-[#e38433] font-medium tracking-tight mb-3 uppercase">Our Approach</p>
            <p className="text-sm text-gray-700 font-normal italic leading-relaxed">
              &quot;We use technology to simplify hiring, and humanity to empower careers. Our smart recruitment system ensures efficient, accurate, and transparent talent acquisition processes.&quot;
            </p>
          </div>
        </div>

        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sourcing */}
          <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm flex flex-col h-full hover:border-[#005376]/20 transition-colors">
            <div className="w-12 h-12 bg-[#E6F0F5] text-[#005376] rounded-2xl flex items-center justify-center mb-6">
              <Icon icon="solar:magnifer-linear" className="text-2xl" />
            </div>
            <h3 className="text-xl font-medium tracking-tight text-gray-900 mb-4">AI-Enhanced Sourcing</h3>
            <ul className="space-y-3 text-sm text-gray-500 font-normal flex-grow mb-6">
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> Automated candidate matching</li>
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> Digital skill assessment tools</li>
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> AI-driven CV scanning &amp; verification</li>
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> Talent database &amp; pipeline system</li>
            </ul>
            <div className="pt-5 border-t border-gray-50 mt-auto">
              <p className="text-xs text-gray-400 font-medium tracking-tight uppercase mb-2">Powered By</p>
              <p className="text-xs text-gray-500 font-normal leading-relaxed">Applicant tracking &amp; automation, verified screening systems, precision data-matching tools.</p>
            </div>
          </div>

          {/* Deployment */}
          <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm flex flex-col h-full hover:border-[#e38433]/20 transition-colors">
            <div className="w-12 h-12 bg-[#FDECDA] text-[#e38433] rounded-2xl flex items-center justify-center mb-6">
              <Icon icon="solar:users-group-two-rounded-linear" className="text-2xl" />
            </div>
            <h3 className="text-xl font-medium tracking-tight text-gray-900 mb-4">Overseas Deployment</h3>
            <ul className="space-y-3 text-sm text-gray-500 font-normal flex-grow">
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#005376] text-lg shrink-0 mt-0.5" /> Workforce planning &amp; sourcing</li>
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#005376] text-lg shrink-0 mt-0.5" /> Applicant profiling &amp; documentation</li>
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#005376] text-lg shrink-0 mt-0.5" /> Employer–candidate matching</li>
              <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#005376] text-lg shrink-0 mt-0.5" /> Pre-deployment guidance &amp; support</li>
            </ul>
          </div>

          {/* Visa */}
          <div className="p-8 rounded-3xl bg-[#005376] shadow-sm flex flex-col h-full md:col-span-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6 relative z-10 backdrop-blur-md border border-white/10">
              <Icon icon="solar:document-text-linear" className="text-2xl" />
            </div>
            <h3 className="text-xl font-medium tracking-tight text-white mb-6 relative z-10">Visa &amp; Employment Assistance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <ul className="space-y-3 text-sm text-blue-50 font-normal">
                <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> Visa coordination &amp; document review</li>
                <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> OEC guidance and processing support</li>
              </ul>
              <ul className="space-y-3 text-sm text-blue-50 font-normal">
                <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> Coordination with licensed PRAs</li>
                <li className="flex items-start gap-3"><Icon icon="solar:check-circle-linear" className="text-[#e38433] text-lg shrink-0 mt-0.5" /> End-to-end deployment monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

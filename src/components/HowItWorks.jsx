import { Icon } from '@iconify/react'

const steps = [
  { num: '1', title: 'Profile Submission', desc: 'Candidate submits profile or sourced through internal AI tools.', hoverColor: 'group-hover:border-[#005376] group-hover:text-[#005376]', titleHover: 'group-hover:text-[#005376]' },
  { num: '2', title: 'Automated Scanning', desc: 'Algorithm filters skills, certificates, and relevant experience.', hoverColor: 'group-hover:border-[#e38433] group-hover:text-[#e38433]', titleHover: 'group-hover:text-[#e38433]' },
  { num: '3', title: 'Digital Assessment', desc: 'Comprehensive background validation and competency testing.', hoverColor: 'group-hover:border-[#005376] group-hover:text-[#005376]', titleHover: 'group-hover:text-[#005376]' },
  { num: '4', title: 'Employer Matching', desc: 'Precision shortlist generation matched perfectly to employer needs.', hoverColor: 'group-hover:border-[#e38433] group-hover:text-[#e38433]', titleHover: 'group-hover:text-[#e38433]' },
  { num: '5', title: 'Final Screening', desc: 'In-depth final vetting and complete documentation support.', hoverColor: 'group-hover:border-[#005376] group-hover:text-[#005376]', titleHover: 'group-hover:text-[#005376]' },
]

export default function HowItWorks() {
  return (
    <section id="system" className="w-full bg-white py-24 px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-16 items-stretch">
        {/* Left: Text + Image */}
        <div className="lg:w-1/2 flex flex-col">
          <h2 className="text-4xl font-medium tracking-tight text-gray-900 mb-6">Smart Recruitment System</h2>
          <p className="text-lg text-gray-500 font-normal mb-8 leading-relaxed max-w-lg">
            Our process ensures an efficient, accurate, and transparent talent acquisition journey, integrating AI logic with deep human expertise.
          </p>
          <div className="inline-flex items-center gap-3 bg-[#E6F0F5] text-[#005376] px-5 py-3 rounded-full font-medium text-sm shadow-sm self-start mb-10">
            <Icon icon="solar:verified-check-linear" className="text-lg" />
            <span>Efficient. Accurate. Transparent.</span>
          </div>

          {/* Image grid to fill space */}
          <div className="grid grid-cols-2 gap-4 flex-grow mt-auto">
            <div className="relative rounded-2xl overflow-hidden min-h-[220px]">
              <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Team collaboration" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#005376]/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm font-medium">Team Collaboration</p>
                <p className="text-xs text-white/80">Real-time coordination</p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden min-h-[220px]">
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Digital workspace" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#e38433]/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm font-medium">Digital Workspace</p>
                <p className="text-xs text-white/80">AI-powered tools</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Timeline */}
        <div className="lg:w-1/2 w-full flex items-center">
          <div className="relative border-l border-gray-200 ml-4 space-y-10 pb-4 w-full">
            {steps.map((step) => (
              <div key={step.num} className="relative pl-8 group">
                <div className={`absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-white border border-gray-200 ${step.hoverColor} flex items-center justify-center text-gray-400 text-xs font-medium transition-colors shadow-sm`}>
                  {step.num}
                </div>
                <h4 className={`text-lg font-medium tracking-tight text-gray-900 mb-1 ${step.titleHover} transition-colors`}>{step.title}</h4>
                <p className="text-sm text-gray-500 font-normal">{step.desc}</p>
              </div>
            ))}

            {/* Step 6 - active */}
            <div className="relative pl-8 group">
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[#005376] border border-[#005376] flex items-center justify-center text-white text-xs font-medium shadow-sm">6</div>
              <h4 className="text-lg font-medium tracking-tight text-[#005376] mb-1">Deployment &amp; Monitoring</h4>
              <p className="text-sm text-gray-600 font-normal">Successful placement and continuous ongoing performance monitoring.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { Icon } from '@iconify/react'

const faqs = [
  {
    q: 'What industries does LEGAFORCE specialize in?',
    a: 'We cover a wide range of sectors including Construction & Engineering, Oil & Gas, Hospitality & F&B, Healthcare, Retail, IT & Technology, and Logistics. Our deep industry knowledge ensures we source candidates with the exact skills and certifications required.',
  },
  {
    q: 'How does your AI-powered screening work?',
    a: 'Our proprietary system uses machine learning algorithms to scan CVs, match skills to job requirements, verify certifications, and rank candidates by fit score. This reduces screening time by up to 80% while improving match accuracy significantly.',
  },
  {
    q: 'Which countries do you deploy workers to?',
    a: 'We primarily deploy talent to the Kingdom of Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, and Oman. We also support deployments to select markets in Europe and East Asia through our licensed recruitment agency partners.',
  },
  {
    q: 'Are you a licensed recruitment agency?',
    a: 'We currently work exclusively with licensed Private Recruitment Agencies (PRAs) in the Philippines and partner agencies in other source countries. We are in the process of securing our own recruitment license to serve clients directly.',
  },
  {
    q: 'How long does the recruitment process take?',
    a: 'Depending on the role and volume, our standard deployment timeline ranges from 3 to 8 weeks from job order to worker arrival. Our AI screening and pre-qualified talent pipeline allow us to expedite urgent requirements significantly.',
  },
  {
    q: 'What support do you provide after deployment?',
    a: 'We offer end-to-end post-deployment monitoring including worker welfare checks, performance tracking, employer feedback loops, and issue resolution support — ensuring a smooth and successful placement for all parties.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="w-full bg-white py-24 px-6 border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-16 items-start">
        {/* Left */}
        <div className="lg:w-1/3 lg:sticky lg:top-12">
          <p className="text-xs text-[#e38433] font-medium tracking-widest uppercase mb-4">FAQ</p>
          <h2 className="text-4xl font-medium tracking-tight text-gray-900 mb-6">Frequently asked questions</h2>
          <p className="text-lg text-gray-500 font-normal leading-relaxed mb-8">
            Everything you need to know about our recruitment process, compliance, and global deployment services.
          </p>
          <a href="#contact" className="inline-flex items-center gap-2 text-[#005376] text-sm font-medium hover:underline">
            <Icon icon="solar:chat-round-dots-linear" className="text-lg" />
            Still have questions? Contact us
          </a>
        </div>

        {/* Right - Accordion */}
        <div className="lg:w-2/3 w-full">
          <div className="divide-y divide-gray-100">
            {faqs.map((faq, i) => (
              <div key={i} className="py-6">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-start justify-between gap-4 text-left group"
                >
                  <h4 className="text-base font-medium tracking-tight text-gray-900 group-hover:text-[#005376] transition-colors">{faq.q}</h4>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${open === i ? 'bg-[#005376] text-white rotate-45' : 'bg-[#E6F0F5] text-[#005376]'}`}>
                    <Icon icon="solar:add-circle-linear" className="text-lg" />
                  </div>
                </button>
                {open === i && (
                  <p className="mt-4 text-sm text-gray-500 font-normal leading-relaxed pr-12">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

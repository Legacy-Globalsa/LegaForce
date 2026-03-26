import { Icon } from '@iconify/react'
import logo from '../assets/Logo.png'

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-[#FDFBF7] border-t border-gray-200 pt-24 pb-12 px-6">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <img src={logo} alt="Legaforce Logo" className="h-10 w-auto" />
          </div>
          <p className="text-gray-500 font-normal text-sm mb-6 leading-relaxed max-w-md">
            <strong className="font-medium text-gray-800">A Division of Legacy Global Commercial Services Co.</strong><br /><br />
            LEGAFORCE stands at the forefront of modern, ethical, and intelligent manpower solutions. We use technology to simplify hiring, and humanity to empower careers.
          </p>
          <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl max-w-md mb-8">
            <p className="text-xs text-gray-500 font-normal leading-relaxed italic">
              We work exclusively with licensed recruitment agencies in the Philippines, and we are in the process of securing our own recruitment license to serve you directly and more efficiently in the near future.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {[
              { icon: 'mdi:linkedin', href: '#' },
              { icon: 'mdi:twitter', href: '#' },
              { icon: 'mdi:facebook', href: '#' },
              { icon: 'mdi:instagram', href: '#' },
            ].map((s) => (
              <a key={s.icon} href={s.href} className="w-10 h-10 rounded-full bg-[#E6F0F5] text-[#005376] flex items-center justify-center hover:bg-[#005376] hover:text-white transition-colors">
                <Icon icon={s.icon} className="text-lg" />
              </a>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FDECDA] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50"></div>
          <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-2 relative z-10">Get in touch</h3>
          <p className="text-gray-500 text-sm mb-8 font-normal relative z-10">Build your workforce with speed, precision, and innovation.</p>

          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-4 text-sm text-gray-700 font-medium group">
              <div className="w-10 h-10 rounded-full bg-[#E6F0F5] text-[#005376] flex items-center justify-center group-hover:bg-[#005376] group-hover:text-white transition-colors">
                <Icon icon="solar:phone-linear" className="text-lg" />
              </div>
              +966 50 360 2359
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-700 font-medium group">
              <div className="w-10 h-10 rounded-full bg-[#E6F0F5] text-[#005376] flex items-center justify-center group-hover:bg-[#005376] group-hover:text-white transition-colors">
                <Icon icon="solar:letter-linear" className="text-lg" />
              </div>
              info@legacyglobalsa.com
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-700 font-medium group cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-[#E6F0F5] text-[#005376] flex items-center justify-center group-hover:bg-[#005376] group-hover:text-white transition-colors">
                <Icon icon="solar:global-linear" className="text-lg" />
              </div>
              www.legacyglobalsa.com
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-700 font-medium group">
              <div className="w-10 h-10 rounded-full bg-[#E6F0F5] text-[#005376] flex items-center justify-center group-hover:bg-[#005376] group-hover:text-white transition-colors">
                <Icon icon="solar:map-point-linear" className="text-lg" />
              </div>
              <span className="max-w-[200px] leading-relaxed">Near Al Mutlaq Hotel King Abdulaziz Rd, Kingdom of Saudi Arabia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer links grid */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 pb-12 border-t border-gray-100">
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Services</h4>
          <ul className="space-y-3 text-sm text-gray-500 font-normal">
            <li><a href="#expertise" className="hover:text-[#005376] transition-colors">AI-Enhanced Sourcing</a></li>
            <li><a href="#expertise" className="hover:text-[#005376] transition-colors">Overseas Deployment</a></li>
            <li><a href="#expertise" className="hover:text-[#005376] transition-colors">Visa Assistance</a></li>
            <li><a href="#system" className="hover:text-[#005376] transition-colors">Smart Recruitment</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Industries</h4>
          <ul className="space-y-3 text-sm text-gray-500 font-normal">
            <li><a href="#industries" className="hover:text-[#005376] transition-colors">Construction &amp; Engineering</a></li>
            <li><a href="#industries" className="hover:text-[#005376] transition-colors">Oil, Gas &amp; Energy</a></li>
            <li><a href="#industries" className="hover:text-[#005376] transition-colors">Hospitality &amp; F&amp;B</a></li>
            <li><a href="#industries" className="hover:text-[#005376] transition-colors">Healthcare Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Company</h4>
          <ul className="space-y-3 text-sm text-gray-500 font-normal">
            <li><a href="#why-us" className="hover:text-[#005376] transition-colors">About Us</a></li>
            <li><a href="#why-us" className="hover:text-[#005376] transition-colors">Why LEGAFORCE</a></li>
            <li><a href="#contact" className="hover:text-[#005376] transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-[#005376] transition-colors">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Resources</h4>
          <ul className="space-y-3 text-sm text-gray-500 font-normal">
            <li><a href="#" className="hover:text-[#005376] transition-colors">Blog &amp; Insights</a></li>
            <li><a href="#" className="hover:text-[#005376] transition-colors">Case Studies</a></li>
            <li><a href="#" className="hover:text-[#005376] transition-colors">Compliance Guide</a></li>
            <li><a href="#" className="hover:text-[#005376] transition-colors">Partner Program</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 max-w-[1440px] mx-auto">
        <div className="text-xs text-gray-400 font-normal">
          © 2024 LEGAFORCE. All rights reserved.
        </div>
        <div className="flex gap-6 text-xs text-gray-400 font-normal">
          <a href="#" className="hover:text-[#005376] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#005376] transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[#005376] transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  )
}

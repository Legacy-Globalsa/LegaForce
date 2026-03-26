import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Industries from './components/Industries'
import Stats from './components/Stats'
import Expertise from './components/Expertise'
import WhyUs from './components/WhyUs'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import CTABanner from './components/CTABanner'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-[#FDFBF7] text-gray-900 antialiased selection:bg-[#005376] selection:text-white">
      <Navbar />
      <Hero />
      <Industries />
      <Stats />
      <Expertise />
      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <CTABanner />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App

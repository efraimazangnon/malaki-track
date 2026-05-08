import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import ProblemSection from '@/components/sections/Problem'
import FeaturesSection from '@/components/sections/Features'
import WhatsAppSection from '@/components/sections/WhatsApp'
import BottomSections from '@/components/sections/BottomSections'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <FeaturesSection />
        <WhatsAppSection />
        <BottomSections />
      </main>
      <Footer />

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/22900000000"
        target="_blank"
        rel="noreferrer"
        style={{
          position: 'fixed', bottom: 28, right: 28, zIndex: 200,
          width: 54, height: 54, background: '#25D366', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(37,211,102,0.4)',
          fontSize: '1.4rem', textDecoration: 'none',
          transition: 'all 0.2s',
          animation: 'fadeIn 0.5s 1s ease both',
        }}
        title="Contacter sur WhatsApp"
      >💬</a>
    </>
  )
}

import { HeroSection } from '@/components/sections/hero-section'
import { ServicesSection } from '@/components/sections/services-section'
import { WorkshopsSection } from '@/components/sections/workshops-section'
import { PrivateEventsSection } from '@/components/sections/private-events-section'
import { ProcessSection } from '@/components/sections/process-section'
import { AboutSection } from '@/components/sections/about-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { ContactSection } from '@/components/sections/contact-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WorkshopsSection />
      <PrivateEventsSection />
      <ProcessSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}

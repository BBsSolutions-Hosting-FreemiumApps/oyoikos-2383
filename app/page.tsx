import { ContactCta } from '@/components/contact-cta'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Testimonial } from '@/components/testimonial'
import { WhyOyoikos } from '@/components/why-oyoikos'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <WhyOyoikos />
        <Testimonial />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}

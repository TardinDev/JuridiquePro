import { Hero } from "@/components/sections/Hero"
import { Services } from "@/components/sections/Services"
import { WhyUs } from "@/components/sections/WhyUs"
import { Stats } from "@/components/sections/Stats"
import { Testimonials } from "@/components/sections/Testimonials"
import { FAQ } from "@/components/sections/FAQ"
import { CTA } from "@/components/sections/CTA"
import { HomepageContent } from "@/components/sections/HomepageContent"
import { useSEO, pageSEO } from "@/hooks/useSEO"

export default function Home() {
  useSEO(pageSEO("/"))

  return (
    <div className="relative">
      <Hero />
      <HomepageContent position="after-hero" />
      <Services />
      <HomepageContent position="after-services" />
      <WhyUs />
      <Stats />
      <HomepageContent position="after-stats" />
      <Testimonials />
      <HomepageContent position="after-testimonials" />
      <FAQ />
      <CTA />
    </div>
  )
}

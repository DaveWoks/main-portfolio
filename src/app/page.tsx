import { Reveal } from "@/components/layout/reveal"
import { ContactCta } from "@/components/sections/contact-cta"
import { FeaturedWorkPreview } from "@/components/sections/featured-work-preview"
import { Hero } from "@/components/sections/hero"
import { HowIWork } from "@/components/sections/how-i-work"
import { NowStrip } from "@/components/sections/now-strip"
import { ShapedProducts } from "@/components/sections/shaped-products"
import { Testimonial } from "@/components/sections/testimonial"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reveal>
        <NowStrip />
      </Reveal>
      <Reveal>
        <FeaturedWorkPreview />
      </Reveal>
      <Reveal>
        <ShapedProducts />
      </Reveal>
      <Reveal>
        <HowIWork />
      </Reveal>
      <Reveal>
        <Testimonial />
      </Reveal>
      <Reveal>
        <ContactCta />
      </Reveal>
    </>
  )
}

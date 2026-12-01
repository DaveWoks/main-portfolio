import type { Metadata } from "next"
import Image from "next/image"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { contactEmailHref, cvHref } from "@/lib/contact"
import { experience, focusAreas } from "@/lib/profile"

export const metadata: Metadata = {
  title: "About",
  description:
    "About Dave Woks, a senior product designer working across commerce, digital identity and legal technology.",
}

export default function AboutPage() {
  return (
    <div className="bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:160px_160px]">
      <Container>
        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          <div className="pt-16 lg:sticky lg:top-20 lg:flex lg:h-[calc(100svh-5rem)] lg:flex-col lg:justify-center lg:pt-0">
            <div className="about-portrait-shrink @container">
              <p className="text-center text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
                About
              </p>

              <div className="relative mt-8">
                <h1 className="absolute inset-x-0 top-[14%] whitespace-nowrap text-center text-[19cqw] font-bold lowercase leading-none tracking-tighter text-content-primary">
                  Dave Woks
                </h1>
                <Image
                  src="/images/dave-woks-cutout.png"
                  alt="Portrait of Dave Woks"
                  width={896}
                  height={1066}
                  priority
                  sizes="(min-width: 1024px) 30vw, 70vw"
                  className="relative mx-auto w-[70%]"
                />
              </div>
            </div>
          </div>

          <div className="pt-12 pb-20 sm:pb-24 lg:pt-40 lg:pb-32">
            <section aria-label="Introduction">
              <p className="max-w-2xl text-lg leading-8 text-content-secondary">
                My name is Wokoma David. You can call me{" "}
                <strong className="font-semibold text-content-primary">Dave Woks.</strong>
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
                Senior Product Designer with over five years of experience designing SaaS products
                across commerce, digital identity, and legal technology. I partner with founders and
                engineering teams to turn complex business challenges into intuitive, scalable
                products.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
                I trained as a civil engineer before moving into product design, and I still
                approach products the same way, structure first.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <a href={contactEmailHref}>Get in touch</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <a href={cvHref} target="_blank" rel="noopener noreferrer">
                    Download my CV
                  </a>
                </Button>
              </div>
            </section>

            <section aria-labelledby="focus-heading" className="mt-16 sm:mt-20">
              <h2
                id="focus-heading"
                className="text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
              >
                What I focus on
              </h2>
              <ul className="mt-8 flex flex-wrap gap-3">
                {focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-xl border border-line bg-page px-4 py-2 text-sm text-content-secondary"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="experience-heading" className="mt-16 sm:mt-20">
              <h2
                id="experience-heading"
                className="text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
              >
                Experience
              </h2>
              <ol className="mt-8">
                {experience.map((item) => (
                  <li key={item.organization} className="border-t border-line py-8">
                    <p className="text-sm text-content-muted">{item.period}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-content-primary">
                      {item.role}, {item.organization}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-content-secondary">{item.summary}</p>
                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-10 items-center rounded-sm text-sm font-medium text-content-primary underline decoration-line underline-offset-4 transition-colors duration-200 hover:decoration-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none"
                      >
                        {item.link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="education-heading" className="mt-16 sm:mt-20">
              <h2
                id="education-heading"
                className="text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
              >
                Education
              </h2>
              <div className="mt-8 border-t border-line pt-8">
                <p className="text-sm text-content-muted">2015 to 2020</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-content-primary">
                  B.Eng. Civil Engineering
                </h3>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

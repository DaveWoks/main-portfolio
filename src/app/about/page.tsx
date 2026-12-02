import type { Metadata } from "next"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { contactEmailHref, cvHref } from "@/lib/contact"
import { experience, focusAreas } from "@/lib/profile"

export const metadata: Metadata = {
  title: "About",
  description:
    "About Dave Woks, a senior product designer working across commerce, digital identity and legal technology.",
}

// Positions are measured from David's mockup, as percentages of the portrait stage.
const verticalGuideLines = ["13%", "34.15%", "55.2%", "71.1%", "85.65%"]
const horizontalGuideLines = ["22.8%", "77.5%"]

export default function AboutPage() {
  return (
    <div className="about-surface">
      <div className="relative">
        <div className="about-stage-shrink @container relative aspect-[2000/1149] w-full overflow-hidden lg:sticky lg:top-20">
          {verticalGuideLines.map((left) => (
            <span
              key={left}
              aria-hidden="true"
              className="absolute inset-y-0 w-px bg-[var(--guide-line)]"
              style={{ left }}
            />
          ))}
          {horizontalGuideLines.map((top) => (
            <span
              key={top}
              aria-hidden="true"
              className="absolute inset-x-0 h-px bg-[var(--guide-line)]"
              style={{ top }}
            />
          ))}

          <h1 className="absolute top-[22.15%] left-[9.25%] whitespace-nowrap text-[15.6cqw] font-bold lowercase leading-none tracking-[-0.085em] text-content-primary">
            Dave Woks
          </h1>

          <Image
            src="/images/dave-woks-cutout.png"
            alt="Portrait of Dave Woks"
            width={896}
            height={1066}
            priority
            sizes="42vw"
            className="absolute top-[14.6%] left-[13%] w-[42.2%]"
          />

          <p className="absolute top-[9.66%] left-[34.15%] -translate-x-1/2 -translate-y-1/2 text-[max(0.75rem,1.3cqw)] font-medium uppercase tracking-[0.24em] text-content-muted">
            About
          </p>
        </div>

        <div className="px-5 pt-12 pb-20 sm:px-6 sm:pb-24 lg:relative lg:-mt-[57.45%] lg:mr-[7%] lg:ml-[58.6%] lg:px-0 lg:pt-[35%] lg:pb-32">
          <section aria-label="Introduction">
            <p className="max-w-2xl text-base text-content-muted">
              My name is Wokoma David. You can call me{" "}
              <strong className="font-semibold text-content-primary">Dave Woks.</strong>
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-content-secondary">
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
          </section>        </div>
      </div>
    </div>
  )
}

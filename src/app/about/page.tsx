import type { Metadata } from "next"
import Image from "next/image"

import { Reveal } from "@/components/layout/reveal"
import { RevealText } from "@/components/layout/reveal-text"
import { Button } from "@/components/ui/button"
import { contactEmailHref, cvHref } from "@/lib/contact"
import { experience, focusAreas } from "@/lib/profile"

export const metadata: Metadata = {
  title: "About",
  description:
    "About Dave Woks, a senior product designer working across commerce, digital identity and legal technology.",
}

// Positions are measured from David's mockups, as percentages of the portrait stage.
const mobileVerticalGuideLines = ["13.5%", "49.25%", "85.2%"]
const desktopVerticalGuideLines = ["13%", "34.15%", "55.2%", "71.1%", "85.65%"]
const horizontalGuideLines = ["22.8%", "77.5%"]

export default function AboutPage() {
  return (
    <div className="about-surface">
      <div className="relative">
        <div className="about-stage-shrink @container relative aspect-[999/975] w-full overflow-hidden lg:sticky lg:top-20 lg:aspect-[2000/1149]">
          {mobileVerticalGuideLines.map((left) => (
            <span
              key={left}
              aria-hidden="true"
              className="absolute inset-y-0 w-px bg-[var(--guide-line)] lg:hidden"
              style={{ left }}
            />
          ))}
          {desktopVerticalGuideLines.map((left) => (
            <span
              key={left}
              aria-hidden="true"
              className="absolute inset-y-0 hidden w-px bg-[var(--guide-line)] lg:block"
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
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[var(--guide-line)]" />

          <h1 className="absolute top-[20.8%] left-[8.5%] text-[35.5cqw] font-bold lowercase leading-[0.77] tracking-[-0.085em] text-content-primary lg:top-[22.15%] lg:left-[9.25%] lg:whitespace-nowrap lg:text-[15.6cqw] lg:leading-none">
            <span className="block lg:inline">Dave</span>{" "}
            <span className="block lg:inline">Woks</span>
          </h1>

          <Image
            src="/images/dave-woks-cutout.png"
            alt="Portrait of Dave Woks"
            width={896}
            height={1066}
            priority
            sizes="(min-width: 1920px) 810px, (min-width: 1024px) 42vw, 72vw"
            className="absolute top-[14.6%] left-[13.5%] w-[71.7%] lg:left-[13%] lg:w-[42.2%]"
          />

          <p className="absolute top-[9.66%] left-[49.25%] -translate-x-1/2 -translate-y-1/2 text-[max(0.75rem,1.3cqw)] font-medium uppercase tracking-[0.24em] text-content-muted lg:left-[34.15%]">
            About
          </p>
        </div>

        <div className="px-5 pt-8 pb-20 sm:px-6 sm:pb-24 lg:relative lg:-mt-[57.45%] lg:mr-[7%] lg:ml-[58.6%] lg:px-0 lg:pt-[35%] lg:pb-32">
          <Reveal>
            <section aria-label="Introduction">
              <p className="reveal-rise max-w-2xl text-base text-content-muted">
                My name is Wokoma David. You can call me{" "}
                <strong className="mt-1 block text-[14.5vw] font-bold leading-none tracking-[-0.06em] text-content-primary lg:mt-0 lg:inline lg:text-base lg:font-semibold lg:leading-normal lg:tracking-normal">
                  Dave Woks.
                </strong>
              </p>
              <p className="reveal-rise mt-8 max-w-2xl text-lg leading-8 text-content-secondary [--reveal-delay:100ms] lg:mt-4">
                Senior Product Designer with over five years of experience designing SaaS products
                across commerce, digital identity, and legal technology. I partner with founders and
                engineering teams to turn complex business challenges into intuitive, scalable
                products.
              </p>
              <p className="reveal-rise mt-6 max-w-2xl text-lg leading-8 text-content-secondary [--reveal-delay:200ms]">
                I trained as a civil engineer before moving into product design, and I still
                approach products the same way, structure first.
              </p>

              <div className="reveal-rise mt-10 flex flex-col gap-3 [--reveal-delay:300ms] sm:flex-row">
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
          </Reveal>

          <Reveal>
            <section aria-labelledby="focus-heading" className="mt-16 sm:mt-20">
              <h2
                id="focus-heading"
                className="text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
              >
                <RevealText text="What I focus on" />
              </h2>
              <ul className="reveal-rise mt-8 flex flex-wrap gap-3 [--reveal-delay:500ms]">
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
          </Reveal>

          <Reveal>
            <section aria-labelledby="experience-heading" className="mt-16 sm:mt-20">
              <h2
                id="experience-heading"
                className="text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
              >
                <RevealText text="Experience" />
              </h2>
              <ol className="reveal-rise mt-8 [--reveal-delay:500ms]">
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
          </Reveal>

          <Reveal>
            <section aria-labelledby="education-heading" className="mt-16 sm:mt-20">
              <h2
                id="education-heading"
                className="text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
              >
                <RevealText text="Education" />
              </h2>
              <div className="reveal-rise mt-8 border-t border-line pt-8 [--reveal-delay:500ms]">
                <p className="text-sm text-content-muted">2015 to 2020</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-content-primary">
                  B.Eng. Civil Engineering
                </h3>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  )
}

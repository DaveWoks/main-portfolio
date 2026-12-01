import type { Metadata } from "next"
import Image from "next/image"

import { Container } from "@/components/layout/container"
import { SectionShell } from "@/components/layout/section-shell"
import { experience, focusAreas } from "@/lib/profile"

export const metadata: Metadata = {
  title: "About",
  description:
    "About Dave Woks, a senior product designer working across commerce, digital identity and legal technology.",
}

export default function AboutPage() {
  return (
    <>
      <section className="py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-end lg:gap-16">
            <Image
              src="/images/wokoma-david.jpg"
              alt="Portrait of Dave Woks"
              width={896}
              height={1114}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="w-full max-w-md rounded-2xl border border-line"
            />

            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
                About
              </p>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">
                Dave Woks
              </h1>
              <p className="mt-4 text-base text-content-muted">
                My full name is Wokoma David. You can call me Dave Woks.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
                Senior Product Designer with over five years of experience designing SaaS products
                across commerce, digital identity, and legal technology. I partner with founders and
                engineering teams to turn complex business challenges into intuitive, scalable
                products.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
                Draft line: I trained as a civil engineer before moving into product design, and I
                still approach products the same way, structure first.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <SectionShell id="focus" title="What I focus on">
        <ul className="flex flex-wrap gap-3">
          {focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-xl border border-line px-4 py-2 text-sm text-content-secondary"
            >
              {area}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell id="experience" title="Experience">
        <ol>
          {experience.map((item) => (
            <li
              key={item.organization}
              className="grid gap-2 border-t border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
            >
              <p className="text-sm text-content-muted">{item.period}</p>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-content-primary">
                  {item.role}, {item.organization}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-content-secondary">
                  {item.summary}
                </p>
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
              </div>
            </li>
          ))}
        </ol>
      </SectionShell>

      <SectionShell id="education" title="Education">
        <div className="grid gap-2 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
          <p className="text-sm text-content-muted">2015 to 2020</p>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-content-primary">
              B.Eng. Civil Engineering
            </h3>
            <p className="mt-3 text-base leading-7 text-content-secondary">
              Niger Delta University, Bayelsa State
            </p>
          </div>
        </div>
      </SectionShell>
    </>
  )
}

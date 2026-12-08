import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/layout/reveal"
import { RevealText } from "@/components/layout/reveal-text"
import { FeaturedWorkCard } from "@/components/sections/featured-work-card"
import { Button } from "@/components/ui/button"
import { featuredProjects } from "@/lib/projects"

export function FeaturedWorkPreview() {
  return (
    <section id="featured-work-preview" className="bg-page text-content-primary">
      <div className="overflow-hidden border-y border-line bg-surface-1 py-24 sm:py-32 lg:py-36">
        <Container>
          <Reveal>
            <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-[500px]">
              <p className="absolute left-1/2 top-8 z-10 -translate-x-1/2 text-center text-sm font-medium uppercase tracking-[0.24em] text-content-muted sm:top-10 lg:top-12">
                <span className="reveal-rise block">Selected Work</span>
              </p>

              <p
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 text-center text-[25vw] font-black uppercase leading-[0.78] tracking-tight text-content-primary/[0.045] sm:text-[20vw] lg:text-[14.5rem]"
              >
                Featured
                <br />
                Work
              </p>

              <div className="relative z-10 flex min-h-[280px] items-center justify-center text-center sm:min-h-[320px] lg:min-h-[360px]">
                <div className="mx-auto max-w-3xl">
                  <p className="mt-80 text-2xl font-semibold leading-tight text-content-primary sm:mt-92 sm:text-3xl lg:mt-100">
                    <RevealText text="Selected proof of product thinking, systems, and execution." />
                  </p>

                  <p className="reveal-rise mt-4 text-base leading-7 text-content-secondary [--reveal-delay:900ms]">
                    A concise preview of the work, decisions, and outcomes behind
                    the full case studies.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>

      <div className="overflow-x-clip py-20 sm:py-24">
        <Container>
          <div>
            {featuredProjects.map((project, index) => (
              <Reveal
                key={project.name}
                effect="card"
                className="border-t border-line first:border-t-0"
              >
                <FeaturedWorkCard project={project} visualNumber={index + 1} />
              </Reveal>
            ))}
          </div>

          <Reveal effect="rise" className="border-t border-line pt-12">
            <Button asChild>
              <Link href="/work">
                View All Work
              </Link>
            </Button>
          </Reveal>
        </Container>
      </div>
    </section>
  )
}

import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"

const featuredProjects = [
  {
    title: "Project One",
    description:
      "Placeholder description for a featured project and the problem it helped solve.",
    outcome: "Outcome placeholder.",
  },
  {
    title: "Project Two",
    description:
      "Placeholder description for a featured project and the product thinking behind it.",
    outcome: "Outcome placeholder.",
  },
  {
    title: "Project Three",
    description:
      "Placeholder description for a featured project and the system it improved.",
    outcome: "Outcome placeholder.",
  },
]

export function FeaturedWorkPreview() {
  return (
    <section id="featured-work-preview" className="bg-page text-content-primary">
      <div className="overflow-hidden border-y border-line bg-surface-1 py-24 sm:py-32 lg:py-36">
        <Container>
          <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-[500px]">
            <p className="absolute left-1/2 top-8 z-10 -translate-x-1/2 text-center text-sm font-medium uppercase tracking-[0.24em] text-content-muted sm:top-10 lg:top-12">
              Selected Work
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
                  Selected proof of product thinking, systems, and execution.
                </p>

                <p className="mt-4 text-base leading-7 text-content-secondary">
                  A concise preview of the work, decisions, and outcomes behind
                  the full case studies.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <div className="py-20 sm:py-24">
        <Container>
          <div>
            {featuredProjects.map((project, index) => (
              <article
                key={project.title}
                className="grid gap-8 border-t border-line py-12 first:pt-0 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.65fr)] lg:gap-10"
              >
                <div className="aspect-[16/10] bg-surface-2">
                  <div className="flex h-full items-center justify-center border border-line text-sm text-content-muted">
                    Visual placeholder {index + 1}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-10 lg:py-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-content-muted">
                      Featured Case Study
                    </p>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-content-primary sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-base leading-7 text-content-secondary">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-content-muted">
                      Outcome
                    </p>

                    <p className="mt-3 text-sm font-medium leading-6 text-content-primary">
                      {project.outcome}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-line pt-12">
            <Button asChild>
              <Link href="/work">
                View All Work
              </Link>
            </Button>
          </div>
        </Container>
      </div>
    </section>
  )
}

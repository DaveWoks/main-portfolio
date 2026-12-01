import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { contactEmailHref } from "@/lib/contact"

export function Hero() {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
            Senior Product Designer
          </p>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Placeholder headline for a premium portfolio experience.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
            This supporting text will be replaced with final portfolio copy. For
            now, it describes the work, systems, and outcomes at a high level.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <Link href="/work">View my Work</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary"
            >
              <a href={contactEmailHref}>Let&apos;s Talk</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

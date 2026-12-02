import Link from "next/link"
import { connection } from "next/server"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { contactEmailHref } from "@/lib/contact"
import { pickHeroMessage } from "@/lib/hero-messages"

export async function Hero() {
  // Waiting for the request makes the page render per visit, so each load can show a different message.
  await connection()
  const heroMessage = pickHeroMessage()

  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
            Senior Product Designer
          </p>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {heroMessage.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
            {heroMessage.supportingText}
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

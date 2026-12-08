import { ChevronRight, MessageCircle } from "lucide-react"
import Link from "next/link"
import { connection } from "next/server"

import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/layout/reveal"
import { RevealText } from "@/components/layout/reveal-text"
import { Button } from "@/components/ui/button"
import { cvHref } from "@/lib/contact"
import { pickHeroMessage } from "@/lib/hero-messages"

export async function Hero() {
  // Waiting for the request makes the page render per visit, so each load can show a different message.
  await connection()
  const heroMessage = pickHeroMessage()

  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <Container>
        <Reveal className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted reveal-rise [--reveal-delay:100ms]">
            Senior Product Designer
          </p>

          <h1 className="mt-6 text-5xl font-bold tracking-tight [--reveal-delay:300ms] sm:text-6xl lg:text-7xl">
            <RevealText text={heroMessage.headline} />
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary reveal-rise [--reveal-delay:700ms]">
            {heroMessage.supportingText}
          </p>

          <div className="mt-10 flex flex-col gap-3 reveal-rise [--reveal-delay:800ms] sm:flex-row">
            <Button
              asChild
              className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <Link href="/contact">
                <MessageCircle aria-hidden="true" />
                Let&apos;s talk
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary"
            >
              <Link href="/work">View my work</Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="h-10 rounded-xl px-4 text-content-muted hover:bg-transparent hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <a href={cvHref} download>
                Download my Resume
                <ChevronRight
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transition-none"
                />
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

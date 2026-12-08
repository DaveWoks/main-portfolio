import type { ReactNode } from "react"

import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/layout/reveal"
import { RevealText } from "@/components/layout/reveal-text"

type SectionShellProps = {
  id: string
  title: string
  children: ReactNode
}

export function SectionShell({ id, title, children }: SectionShellProps) {
  return (
    <section id={id} className="py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <div className="mb-10">
            <h2 className="text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl">
              <RevealText text={title} />
            </h2>
          </div>

          <div className="reveal-rise [--reveal-delay:500ms]">{children}</div>
        </Reveal>
      </Container>
    </section>
  )
}

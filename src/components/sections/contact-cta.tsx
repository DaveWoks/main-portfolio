import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { contactEmail, contactEmailHref } from "@/lib/contact"

export function ContactCta() {
  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
            Contact
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl">
            Have a product in mind? Let&apos;s shape it together.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
            I partner with founders and teams to turn early ideas and complex workflows into clear, usable products. Tell me what you are building.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button
              asChild
              className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <Link href="/contact">Let&apos;s Talk</Link>
            </Button>
            <a
              href={contactEmailHref}
              className="break-all rounded-sm text-base text-content-secondary transition-colors duration-200 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none"
            >
              {contactEmail}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}

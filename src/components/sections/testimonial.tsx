import { Container } from "@/components/layout/container"

const testimonial = {
  quote:
    "Placeholder founder quote. This will be replaced with a real testimonial about working with Wokoma David.",
  name: "Founder name",
  title: "Founder, Company",
}

export function Testimonial() {
  return (
    <section aria-label="Testimonial" className="border-y border-line py-20 sm:py-24 lg:py-32">
      <Container>
        <figure className="max-w-4xl">
          <blockquote className="text-2xl font-medium leading-snug tracking-tight text-content-primary sm:text-3xl lg:text-4xl">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 text-base text-content-secondary">
            <span className="font-medium text-content-primary">{testimonial.name}</span>
            <span className="text-content-muted">, {testimonial.title}</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}

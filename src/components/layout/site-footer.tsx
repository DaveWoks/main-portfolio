import { Container } from "@/components/layout/container"
import { contactLinks } from "@/lib/contact"

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-12">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-content-muted">
            &copy; {new Date().getFullYear()} Dave Woks
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.isExternal ? "_blank" : undefined}
                  rel={link.isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-10 items-center rounded-sm text-sm text-content-secondary transition-colors duration-200 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}

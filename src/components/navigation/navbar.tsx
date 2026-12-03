"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Container } from "@/components/layout/container"
import { AudiencePills } from "@/components/navigation/audience-pills"
import { NavTabs } from "@/components/navigation/nav-tabs"
import { ThemeToggle } from "@/components/navigation/theme-toggle"
import { contactEmailHref } from "@/lib/contact"

// The "View as" audience switcher is hidden for now. Set to true to bring it back.
const showAudienceSwitcher = false

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/70 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 motion-reduce:transition-none">
      <Container>
        <nav aria-label="Main" className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            aria-label="Home"
          >
            <Image
              src="/logo-white.svg"
              alt=""
              width={456}
              height={392}
              className="h-11 w-auto sm:h-12 [[data-theme=light]_&]:hidden"
            />
            <Image
              src="/logo-black.svg"
              alt=""
              width={456}
              height={392}
              className="hidden h-11 w-auto sm:h-12 [[data-theme=light]_&]:block"
            />
          </Link>

          <div className="flex items-center gap-2">
            <div className="hidden flex-col items-end gap-2 md:flex">
              <NavTabs orientation="horizontal" />

              {showAudienceSwitcher && <AudiencePills layout="row" />}
            </div>

            <ThemeToggle />

            <Button
              asChild
              className="hidden h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:inline-flex"
            >
              <a href={contactEmailHref}>Let&apos;s Talk</a>
            </Button>

            <Button
              variant="ghost"
              size="icon-lg"
              className="size-10 rounded-xl text-content-secondary hover:bg-surface-2 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? (
                <X className="size-5" strokeWidth={1.75} />
              ) : (
                <Menu className="size-5" strokeWidth={1.75} />
              )}
            </Button>
          </div>
        </nav>

        {isMenuOpen && (
          <div id="mobile-menu" className="space-y-6 border-t border-line py-6 md:hidden">
            {showAudienceSwitcher && (
              <div>
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
                  View as
                </p>
                <AudiencePills layout="grid" onSelect={closeMenu} />
              </div>
            )}

            <NavTabs orientation="vertical" onNavigate={closeMenu} />

            <Button
              asChild
              className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <a href={contactEmailHref} onClick={closeMenu}>
                Let&apos;s Talk
              </a>
            </Button>
          </div>
        )}
      </Container>
    </header>
  )
}

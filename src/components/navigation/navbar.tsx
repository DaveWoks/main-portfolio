import Image from "next/image"
import Link from "next/link"

import { Container } from "@/components/layout/container"
import { AudiencePills } from "@/components/navigation/audience-pills"
import { SocialLinks } from "@/components/navigation/social-links"
import { ThemeToggle } from "@/components/navigation/theme-toggle"

// The "View as" audience switcher is hidden for now. Set to true to bring it back.
const showAudienceSwitcher = false

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/70 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 motion-reduce:transition-none">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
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

          <div className="flex items-center gap-1 sm:gap-3">
            {showAudienceSwitcher && (
              <div className="hidden md:block">
                <AudiencePills layout="row" />
              </div>
            )}

            <SocialLinks />

            <ThemeToggle />
          </div>
        </div>
      </Container>
    </header>
  )
}

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Container } from "@/components/layout/container"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

const audiences = ["Recruiters", "Engineers", "Clients", "Businesses"]

const storedAudienceKey = "portfolio-audience"

export function Navbar() {
  const [audience, setAudience] = useState(() => {
    const storedAudience =
      typeof window !== "undefined"
        ? window.sessionStorage.getItem(storedAudienceKey)
        : null

    return storedAudience && audiences.includes(storedAudience)
      ? storedAudience
      : ""
  })
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const activePath = location.pathname
  const isHomepage = activePath === "/"

  function handleAudienceClick(selectedAudience: string) {
    setAudience(selectedAudience)
    window.sessionStorage.setItem(storedAudienceKey, selectedAudience)
    setIsMenuOpen(false)

    if (!isHomepage) {
      navigate("/")
    }
  }

  function handleContactClick() {
    setIsMenuOpen(false)
    navigate("/contact")
  }

  return (
    <header className="sticky top-0 z-50 bg-black backdrop-blur-xl">
      <Container>
        <nav className="flex h-20 items-center justify-between md:h-28 md:items-start md:pt-7">
          <Link
            to="/"
            className="text-base font-medium tracking-wide text-white md:pt-3"
            aria-label="Home"
          >
            WDC
          </Link>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-zinc-300 hover:bg-zinc-900 hover:text-white md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>

          <div className="hidden flex-col items-center md:flex">
            <div className="flex items-center gap-5">
              <div className="rounded-t-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-400">
                View as
              </div>

              {navItems.map((item) => {
                const isActive = activePath === item.href

                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative text-sm font-medium text-zinc-400 transition-colors hover:text-white",
                      isActive && "text-white"
                    )}
                  >
                    {item.label}
                  </NavLink>
                )
              })}
            </div>

            <div className="-mt-1 flex items-center gap-1 rounded-lg bg-zinc-900 p-1">
              {audiences.map((item) => (
                <Button
                  key={item}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleAudienceClick(item)}
                  className={
                    isHomepage && audience === item
                      ? "h-8 rounded-md bg-zinc-700 px-3 text-xs font-normal text-white hover:bg-zinc-700 hover:text-white"
                      : "h-8 rounded-md px-3 text-xs font-normal text-zinc-500 hover:bg-transparent hover:text-zinc-300"
                  }
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          <Button
            size="sm"
            className="mt-3 hidden bg-[#3B82F6] text-white hover:bg-[#2563EB] md:inline-flex"
            onClick={handleContactClick}
          >
            Let&apos;s Talk
          </Button>
        </nav>

        {isMenuOpen && (
          <div className="border-t border-white/10 py-5 md:hidden">
            <div className="space-y-5">
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  View As
                </p>

                <div className="grid grid-cols-2 gap-1 rounded-lg bg-zinc-900 p-1">
                  {audiences.map((item) => (
                    <Button
                      key={item}
                      variant="ghost"
                      size="sm"
                      onClick={() => handleAudienceClick(item)}
                      className={
                        isHomepage && audience === item
                          ? "h-8 w-full rounded-md bg-zinc-700 px-3 text-xs font-normal text-white hover:bg-zinc-700 hover:text-white"
                          : "h-8 w-full rounded-md px-3 text-xs font-normal text-zinc-500 hover:bg-transparent hover:text-zinc-300"
                      }
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => {
                    const isActive = activePath === item.href

                    return (
                      <NavLink
                        key={item.href}
                        to={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          "text-sm font-medium text-zinc-400 transition-colors hover:text-white",
                          isActive && "text-white"
                        )}
                      >
                        {item.label}
                      </NavLink>
                    )
                  })}
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <Button
                  size="sm"
                  className="bg-[#3B82F6] text-white hover:bg-[#2563EB]"
                  onClick={handleContactClick}
                >
                  Let&apos;s Talk
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </header>
  )
}

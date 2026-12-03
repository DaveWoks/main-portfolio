"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BriefcaseBusiness, House, Mail, UserRound } from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "/", icon: House },
  { label: "Work", href: "/work", icon: BriefcaseBusiness },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Contact", href: "/contact", icon: Mail },
]

export function FloatingNav() {
  const activePath = usePathname()

  return (
    <>
      {/* Keeps the end of the page clear of the floating menu. */}
      <div aria-hidden="true" className="h-24" />

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:bottom-6"
      >
        <ul className="flex items-center gap-1 rounded-2xl border border-line bg-page/70 p-1.5 shadow-lg shadow-black/5 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 motion-reduce:transition-none">
          {navItems.map((item) => {
            const isActive =
              item.href === "/" ? activePath === "/" : activePath.startsWith(item.href)
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex h-12 min-w-16 flex-col items-center justify-center gap-1 rounded-xl px-3 text-xs font-medium text-content-secondary transition-colors duration-200 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none sm:h-10 sm:flex-row sm:gap-2 sm:px-4 sm:text-sm",
                    isActive && "bg-surface-2 text-content-primary"
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

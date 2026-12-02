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

type NavTabsProps = {
  orientation: "horizontal" | "vertical"
  onNavigate?: () => void
}

export function NavTabs({ orientation, onNavigate }: NavTabsProps) {
  const activePath = usePathname()
  const isVertical = orientation === "vertical"

  return (
    <ul className={cn("flex gap-1", isVertical && "flex-col")}>
      {navItems.map((item) => {
        const isActive =
          item.href === "/" ? activePath === "/" : activePath.startsWith(item.href)
        const Icon = item.icon

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                "relative flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-content-secondary transition-colors duration-200 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none",
                isActive && "text-content-primary",
                isActive &&
                  !isVertical &&
                  "after:absolute after:inset-x-3 after:-bottom-1 after:h-px after:bg-brand"
              )}
            >
              <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

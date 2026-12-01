"use client"

import { usePathname, useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { useAudience } from "@/hooks/use-audience"
import { audiences, type Audience } from "@/lib/audiences"
import { cn } from "@/lib/utils"

type AudiencePillsProps = {
  layout: "row" | "grid"
  onSelect?: () => void
}

export function AudiencePills({ layout, onSelect }: AudiencePillsProps) {
  const { audience, selectAudience } = useAudience()
  const router = useRouter()
  const isHomepage = usePathname() === "/"

  function handleAudienceClick(selectedAudience: Audience) {
    selectAudience(selectedAudience)
    onSelect?.()

    if (!isHomepage) {
      router.push("/")
    }
  }

  return (
    <div
      className={cn(
        "gap-1 rounded-lg bg-surface-2 p-1",
        layout === "row" && "flex items-center",
        layout === "grid" && "grid grid-cols-2"
      )}
    >
      {audiences.map((item) => {
        const isSelected = isHomepage && audience === item

        return (
          <Button
            key={item}
            variant="ghost"
            size="sm"
            onClick={() => handleAudienceClick(item)}
            className={cn(
              "h-8 rounded-md px-3 text-xs font-normal text-content-muted hover:bg-transparent hover:text-content-primary",
              layout === "grid" && "w-full",
              isSelected && "bg-surface-1 text-content-primary hover:bg-surface-1"
            )}
          >
            {item}
          </Button>
        )
      })}
    </div>
  )
}

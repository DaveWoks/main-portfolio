"use client"

import { Lightbulb, LightbulbOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/use-theme"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isLightTheme = theme === "light"

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      aria-label={isLightTheme ? "Switch to dark mode" : "Switch to light mode"}
      onClick={toggleTheme}
      className="size-10 rounded-xl text-content-secondary hover:bg-surface-2 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {isLightTheme ? (
        <LightbulbOff className="size-4.5" strokeWidth={1.75} />
      ) : (
        <Lightbulb className="size-4.5" strokeWidth={1.75} />
      )}
    </Button>
  )
}

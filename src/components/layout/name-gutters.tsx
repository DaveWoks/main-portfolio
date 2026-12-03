import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

type DriftingName = {
  top: string
  sizeClassName: string
  durationSeconds: number
  startOffsetSeconds: number
  isReversed: boolean
}

// Each name crosses the screen on its own slow loop. The start offsets scatter them so they never line up.
const driftingNames: DriftingName[] = [
  { top: "4%", sizeClassName: "text-4xl", durationSeconds: 140, startOffsetSeconds: 20, isReversed: false },
  { top: "12%", sizeClassName: "text-2xl", durationSeconds: 110, startOffsetSeconds: 75, isReversed: true },
  { top: "20%", sizeClassName: "text-6xl", durationSeconds: 170, startOffsetSeconds: 120, isReversed: false },
  { top: "29%", sizeClassName: "text-3xl", durationSeconds: 125, startOffsetSeconds: 10, isReversed: true },
  { top: "37%", sizeClassName: "text-2xl", durationSeconds: 100, startOffsetSeconds: 55, isReversed: false },
  { top: "45%", sizeClassName: "text-5xl", durationSeconds: 155, startOffsetSeconds: 95, isReversed: true },
  { top: "54%", sizeClassName: "text-3xl", durationSeconds: 120, startOffsetSeconds: 35, isReversed: false },
  { top: "62%", sizeClassName: "text-6xl", durationSeconds: 175, startOffsetSeconds: 140, isReversed: true },
  { top: "71%", sizeClassName: "text-2xl", durationSeconds: 105, startOffsetSeconds: 80, isReversed: false },
  { top: "79%", sizeClassName: "text-4xl", durationSeconds: 145, startOffsetSeconds: 5, isReversed: true },
  { top: "87%", sizeClassName: "text-3xl", durationSeconds: 115, startOffsetSeconds: 60, isReversed: false },
  { top: "94%", sizeClassName: "text-5xl", durationSeconds: 160, startOffsetSeconds: 110, isReversed: true },
]

function getDriftStyle(name: DriftingName): CSSProperties {
  return {
    top: name.top,
    animationDuration: `${name.durationSeconds}s`,
    animationDelay: `-${name.startOffsetSeconds}s`,
    animationDirection: name.isReversed ? "reverse" : "normal",
  }
}

// Fills the space beside the centred page frame. Only shows on screens wider than the frame.
export function NameGutters() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden bg-gutter frame:block"
    >
      {driftingNames.map((name) => (
        <span
          key={name.top}
          className={cn(
            "absolute left-0 animate-name-drift whitespace-nowrap font-semibold tracking-tight text-gutter-name motion-reduce:[animation-play-state:paused]",
            name.sizeClassName,
          )}
          style={getDriftStyle(name)}
        >
          Dave Woks
        </span>
      ))}
    </div>
  )
}

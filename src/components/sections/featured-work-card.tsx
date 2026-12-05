"use client"

import { usePointerShift } from "@/hooks/use-pointer-shift"
import type { FeaturedProject } from "@/lib/projects"

type FeaturedWorkCardProps = {
  project: FeaturedProject
  visualNumber: number
}

const visualShapePoints = "0,11.5 9.1,10.5 10.6,0 89.4,0 90.9,10.5 100,11.5 100,100 0,100"

export function FeaturedWorkCard({ project, visualNumber }: FeaturedWorkCardProps) {
  const { handlePointerMove, handlePointerLeave } = usePointerShift()

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="grid translate-x-[var(--shift-x,0px)] translate-y-[var(--shift-y,0px)] gap-8 border-t border-line py-12 [transition:scale_300ms_ease-out_80ms,translate_250ms_ease-out] first:border-t-0 hover:scale-[1.015] motion-reduce:translate-none motion-reduce:scale-100 motion-reduce:transition-none lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.65fr)] lg:gap-10"
    >
      <div className="relative aspect-[16/10] translate-x-[var(--shift-x,0px)] translate-y-[var(--shift-y,0px)] transition-[translate] duration-300 ease-out motion-reduce:translate-none motion-reduce:transition-none">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
        >
          <polygon
            points={visualShapePoints}
            vectorEffect="non-scaling-stroke"
            className="fill-surface-2 stroke-line"
          />
        </svg>

        <p className="relative flex h-full items-center justify-center text-sm text-content-muted">
          Visual placeholder {visualNumber}
        </p>
      </div>

      <div className="flex flex-col justify-between gap-10 lg:py-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-content-muted">
            {project.category}
          </p>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-content-primary sm:text-3xl">
            {project.name}
          </h3>

          <p className="mt-4 text-base leading-7 text-content-secondary">
            {project.summary}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-content-muted">
            Status
          </p>

          <p className="mt-3 text-sm font-medium leading-6 text-content-primary">
            {project.status}
          </p>
        </div>
      </div>
    </article>
  )
}

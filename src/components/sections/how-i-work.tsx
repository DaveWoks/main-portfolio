import { SectionShell } from "@/components/layout/section-shell"
import { processSteps } from "@/lib/profile"

export function HowIWork() {
  return (
    <SectionShell id="how-i-work" title="How I work">
      <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {processSteps.map((step, index) => (
          <li key={step.title} className="border-t border-line pt-6">
            <p className="text-sm font-medium text-content-muted">0{index + 1}</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-content-primary">
              {step.title}
            </h3>
            <p className="mt-3 text-base leading-7 text-content-secondary">{step.description}</p>
          </li>
        ))}
      </ol>
    </SectionShell>
  )
}

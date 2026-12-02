import { Container } from "@/components/layout/container"
import { Card } from "@/components/ui/card"
import { nowItems } from "@/lib/profile"

export function NowStrip() {
  return (
    <section aria-label="At a glance" className="pb-20 sm:pb-24">
      <Container>
        <ul className="grid gap-4 md:grid-cols-3">
          {nowItems.map((item) => (
            <li key={item.label}>
              <Card className="h-full gap-2 rounded-xl bg-surface-1 p-6 text-content-primary ring-line">
                <div className="flex items-center gap-2">
                  <item.icon aria-hidden="true" className="size-4 text-brand" strokeWidth={1.75} />
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
                    {item.label}
                  </p>
                </div>
                <p className="text-base leading-7 text-content-primary">{item.value}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

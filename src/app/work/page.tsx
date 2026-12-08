import type { Metadata } from "next"

import { Reveal } from "@/components/layout/reveal"
import { SectionShell } from "@/components/layout/section-shell"

export const metadata: Metadata = {
  title: "Work",
}

export default function WorkPage() {
  return (
    <Reveal>
      <SectionShell id="work-page" title="Work">
        <p className="text-content-secondary">
          Placeholder content.
        </p>
      </SectionShell>
    </Reveal>
  )
}

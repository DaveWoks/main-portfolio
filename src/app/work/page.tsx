import type { Metadata } from "next"

import { SectionShell } from "@/components/layout/section-shell"

export const metadata: Metadata = {
  title: "Work",
}

export default function WorkPage() {
  return (
    <SectionShell id="work-page" title="Work">
      <p className="text-content-secondary">
        Placeholder content.
      </p>
    </SectionShell>
  )
}

import type { Metadata } from "next"

import { SectionShell } from "@/components/layout/section-shell"

export const metadata: Metadata = {
  title: "About",
}

export default function AboutPage() {
  return (
    <SectionShell id="about-page" title="About">
      <p className="text-content-secondary">
        Placeholder content.
      </p>
    </SectionShell>
  )
}

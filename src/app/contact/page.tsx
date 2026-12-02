import type { Metadata } from "next"

import { SectionShell } from "@/components/layout/section-shell"

export const metadata: Metadata = {
  title: "Contact",
}

export default function ContactPage() {
  return (
    <SectionShell id="contact-page" title="Contact">
      <p className="text-content-secondary">
        Placeholder content.
      </p>
    </SectionShell>
  )
}

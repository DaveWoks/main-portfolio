import type { Metadata } from "next"

import { ContactChat } from "@/components/contact/contact-chat"
import { Reveal } from "@/components/layout/reveal"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask David about his work, process, or availability, or start a conversation about a new project.",
}

export default function ContactPage() {
  return (
    <Reveal effect="rise">
      <ContactChat />
    </Reveal>
  )
}

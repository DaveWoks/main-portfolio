import { BriefcaseBusiness, MapPin, PenTool } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type NowItem = {
  label: string
  value: string
  icon: LucideIcon
}

export type ProcessStep = {
  title: string
  description: string
}

export type ExperienceLink = {
  label: string
  href: string
}

export type ExperienceItem = {
  role: string
  organization: string
  period: string
  summary: string
  link?: ExperienceLink
}

export const nowItems: NowItem[] = [
  {
    label: "Currently",
    value: "Senior Product Designer at Enterprise Insight Solutions",
    icon: BriefcaseBusiness,
  },
  { label: "Designing", value: "SQ Office, Attornx and Doorade", icon: PenTool },
  { label: "Based in", value: "Abuja, Nigeria", icon: MapPin },
]

export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "Discovery sessions with founders to turn business goals into a clear product direction.",
  },
  {
    title: "Map",
    description:
      "User journeys and flows that make complex operations feel simple.",
  },
  {
    title: "Design",
    description:
      "Interfaces and design systems built to scale as the product grows.",
  },
  {
    title: "Deliver",
    description:
      "Close work with engineers and design QA before every release.",
  },
]

export const focusAreas = [
  "Product discovery",
  "UX strategy",
  "User flows",
  "UI design",
  "Design systems",
  "AI assisted design",
]

export const experience: ExperienceItem[] = [
  {
    role: "Senior Product Designer",
    organization: "Enterprise Insight Solutions",
    period: "2021 to present",
    summary:
      "Sole product designer, working directly with founders and engineers. I was the initial designer of Shoppa, a commerce management platform (under NDA), and now make sure its design stays aligned with business needs. I also led the end to end design of Deets, a digital identity platform.",
    link: { label: "Visit shoppahq.com", href: "https://shoppahq.com" },
  },
  {
    role: "Lead Product Designer",
    organization: "Attornx",
    period: "Present",
    summary:
      "Leading end to end design of a legal technology platform and Matt, its AI legal assistant.",
    link: { label: "Visit attornx.com", href: "https://attornx.com" },
  },
  {
    role: "Lead Product Designer",
    organization: "DC App",
    period: "Other projects",
    summary:
      "Designed a church management platform, covering the member mobile app, the admin portal and its design system.",
  },
]

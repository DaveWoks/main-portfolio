export const contactEmail = "wokomadavidchinweuba@gmail.com"

export const contactEmailHref = `mailto:${contactEmail}`

export const linkedinHref = "https://www.linkedin.com/in/david-w-269194163"

export type ContactLink = {
  label: string
  href: string
  isExternal: boolean
}

export const contactLinks: ContactLink[] = [
  { label: "Email", href: contactEmailHref, isExternal: false },
  { label: "LinkedIn", href: linkedinHref, isExternal: true },
  { label: "Deets profile", href: "https://me.deets.digital/dav.w", isExternal: true },
]

export const cvHref = "/cv/dave-woks-cv.pdf"

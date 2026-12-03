"use client"

import { Check, Link2, Mail } from "lucide-react"

import { LinkedinIcon } from "@/components/icons/linkedin-icon"
import { useShareLink } from "@/hooks/use-share-link"
import { contactEmailHref, linkedinHref } from "@/lib/contact"

const linkClassName =
  "inline-flex h-10 items-center gap-1.5 rounded-lg px-2 text-sm text-content-secondary transition-colors duration-200 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"

const labelClassName = "sr-only sm:not-sr-only"

export function SocialLinks() {
  const { isCopied, shareLink } = useShareLink()

  return (
    <ul className="flex items-center gap-1 sm:gap-2">
      <li>
        <a
          href={linkedinHref}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          <LinkedinIcon className="size-4" />
          <span className={labelClassName}>LinkedIn</span>
        </a>
      </li>
      <li>
        <a href={contactEmailHref} className={linkClassName}>
          <Mail className="size-4" strokeWidth={1.75} aria-hidden="true" />
          <span className={labelClassName}>Email</span>
        </a>
      </li>
      <li>
        <button type="button" onClick={shareLink} className={linkClassName}>
          {isCopied ? (
            <Check className="size-4" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Link2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span className={labelClassName}>{isCopied ? "Copied" : "Share link"}</span>
        </button>
        <span role="status" className="sr-only">
          {isCopied ? "Link copied" : ""}
        </span>
      </li>
    </ul>
  )
}

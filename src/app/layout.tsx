import type { Metadata } from "next"
import type { ReactNode } from "react"

import { SiteFooter } from "@/components/layout/site-footer"
import { Navbar } from "@/components/navigation/navbar"
import { themeInitScript } from "@/lib/theme"

import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "David Wokoma | Senior Product Designer",
    template: "%s | David Wokoma",
  },
  description:
    "Portfolio of David Wokoma, a senior product designer shaping SaaS products with founders and engineering teams.",
}

type RootLayoutProps = {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-page text-content-primary transition-colors duration-300 motion-reduce:transition-none">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}

import type { Metadata } from "next"
import { Inter } from "next/font/google"
import type { ReactNode } from "react"

import { NameGutters } from "@/components/layout/name-gutters"
import { Reveal } from "@/components/layout/reveal"
import { SiteFooter } from "@/components/layout/site-footer"
import { FloatingNav } from "@/components/navigation/floating-nav"
import { Navbar } from "@/components/navigation/navbar"
import { themeInitScript } from "@/lib/theme"

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Wokoma David | Senior Product Designer",
    template: "%s | Wokoma David",
  },
  description:
    "Portfolio of Dave Woks, a senior product designer shaping SaaS products with founders and engineering teams.",
}

type RootLayoutProps = {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-page text-content-primary transition-colors duration-300 motion-reduce:transition-none">
        <NameGutters />
        <div className="mx-auto w-full max-w-frame bg-page transition-colors duration-300 motion-reduce:transition-none">
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Reveal effect="rise">
            <SiteFooter />
          </Reveal>
          <FloatingNav />
        </div>
      </body>
    </html>
  )
}

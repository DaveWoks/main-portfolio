import type { Metadata } from "next"
import type { ReactNode } from "react"

import { Navbar } from "@/components/navigation/navbar"
import { themeInitScript } from "@/lib/theme"

import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Dave | UI/UX Designer and Product Consultant",
    template: "%s | Dave",
  },
  description:
    "Portfolio of Dave, a UI/UX designer and product consultant. Selected work, process, and how to get in touch.",
  icons: { icon: "/favicon.svg" },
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
      </body>
    </html>
  )
}

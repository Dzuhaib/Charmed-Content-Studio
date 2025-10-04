import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Charmed Content Studio - Where Luxury Brands Find Their Magic",
  description: "A new era of luxury storytelling is arriving in Devon.",
  icons: {
    icon: "/favicon.png", // path in public folder
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}
      >
        <Suspense fallback={null}>
          <div
            aria-hidden="true"
            className="fixed inset-0 -z-50 bg-center bg-cover"
            style={{
              backgroundImage: 'url("/images/site-background.jpeg")',
              backgroundAttachment: "fixed",
              backgroundRepeat: "no-repeat", // ensure the provided image is used globally and doesn't tile
            }}
          />
          <div
            aria-hidden="true"
            className="fixed inset-0 -z-40"
            style={{
              background: "linear-gradient(to bottom, rgba(0,0,0,0.20), rgba(0,0,0,0.25))", // keep a soft overlay for readability over the photo
            }}
          />
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}

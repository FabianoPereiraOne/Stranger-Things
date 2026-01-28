import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Benguiat } from "./fonts"
import "./globals.css"

const poppins = Poppins({
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-poppins",
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Home | Stranger Things",
  description:
    "A Next.js 13 App Router project showcasing Stranger Things content.",
  icons: {
    icon: "/assets/favicon.ico"
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body
        className={`${poppins.className} ${Benguiat.variable} antialiased bg-[#0C0102]`}
      >
        {children}
      </body>
    </html>
  )
}

import localFont from "next/font/local"

export const Benguiat = localFont({
  src: [
    {
      path: "../public/fonts/BenguiatBold.ttf",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-benguiat"
})

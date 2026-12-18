import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
const sans = Inter_Tight({subsets:["latin"], variable:"--font-sans", display:"swap"});
const serif = Instrument_Serif({subsets:["latin"], weight:"400", style:"italic", variable:"--font-serif", display:"swap"});

export const metadata: Metadata = {
  title: "Ganesh Kharel | Creative Portfolio",
  description:
    "Premium portfolio of Ganesh Kharel, graphic designer, video editor, motion designer, and creative digital marketer.",
  other: {
    "p:domain_verify": "1a652ff43ad71765ec3303cba9115198"
  },
  openGraph: {
    title: "Ganesh Kharel | Make it clean. Make it convert.",
    description:
      "Clean, modern, conversion-focused visuals for brands, creators, and businesses.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${serif.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

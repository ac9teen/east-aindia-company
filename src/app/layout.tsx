import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "East AIndia Company — We put AI to work",
  description:
    "A holding company for the AI consumption era. We don't race to build foundation models — we build the brands that put them to work across India and the world.",
  openGraph: {
    title: "East AIndia Company",
    description:
      "We don't build models. We build the companies that consume them.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body>{children}</body>
    </html>
  );
}

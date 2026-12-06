
import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wajio Tausif | Software Developer",
  description:
    "Portfolio of Wajio Tausif, a Software Developer specializing in Full-Stack Web Development, Laravel, React and Next.js.",
  keywords: [
    "Wajio Tausif",
    "Software Developer",
    "Full Stack Developer",
    "Laravel Developer",
    "React Developer",
    "Next.js Developer",
  ],
  openGraph: {
    title: "Wajio Tausif | Software Developer",
    description: "Building digital experiences through code.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}

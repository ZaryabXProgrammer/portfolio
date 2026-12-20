import { Newsreader, Manrope, JetBrains_Mono } from "next/font/google";
import LiveBackground from "../components/LiveBackground";
import { getActiveThemeStyle } from "../config/theme";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Syed Muhammad Zaryab Haider Naqvi — Software Engineer & Cybersecurity Portfolio",
    template: "%s | Syed Muhammad Zaryab Haider Naqvi",
  },
  description:
    "Academic and professional portfolio of Syed Muhammad Zaryab Haider Naqvi, a Computer Science graduate (NEDUET) and Software Engineer focused on enterprise systems, application security, and secure software engineering.",
  keywords: [
    "Syed Muhammad Zaryab Haider Naqvi",
    "Software Engineer",
    "Application Security",
    "Cybersecurity Portfolio",
    "NED University",
    "Android Security",
    "Full Stack Developer",
  ],
  openGraph: {
    title: "Syed Muhammad Zaryab Haider Naqvi — Software Engineer",
    description:
      "Engineering software. Securing it against threats. Academic and professional portfolio covering enterprise digital banking, application security, and software engineering.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      style={getActiveThemeStyle()}
      className={`${newsreader.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full text-ink selection:bg-lime-accent selection:text-graphite">
        <LiveBackground />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-lime-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-graphite"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

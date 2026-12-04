import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import LayoutShell from "@/components/layout/LayoutShell";

export const metadata: Metadata = {
  title: "Shiva Kumar Induri | GeoAI & Geoinformatics Specialist Portfolio",
  description:
    "Professional portfolio of Shiva Kumar Induri, final year Geoinformatics & AIML student at JNTUH specializing in Remote Sensing, Google Earth Engine, GeoAI, and WebGIS. National Winner of Jal Shakti Hackathon 2025 (₹1,00,000 Grant).",
  keywords: [
    "Shiva Kumar Induri",
    "Geoinformatics",
    "GIS Analyst",
    "Remote Sensing",
    "GeoAI",
    "Google Earth Engine",
    "JNTUH",
    "HydroHarvest AI",
    "Jal Shakti Hackathon",
    "WebGIS",
    "PostGIS",
  ],
  authors: [{ name: "Shiva Kumar Induri", url: "https://github.com/Shivakumarinduri19" }],
  creator: "Shiva Kumar Induri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shiva-portfolio.vercel.app",
    title: "Shiva Kumar Induri | GeoAI & Geoinformatics Specialist Portfolio",
    description:
      "Explore featured GIS, Remote Sensing, and machine learning research projects by Shiva Kumar Induri.",
    siteName: "Shiva Kumar Induri Geoinformatics Portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" style={{ colorScheme: "light" }} suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-[#f0f7ff] text-slate-900 font-sans antialiased selection:bg-blue-500/20 selection:text-slate-900"
      >
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>
          <LayoutShell>{children}</LayoutShell>
        </ThemeProvider>
      </body>
    </html>
  );
}

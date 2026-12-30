import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060913",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description:
    "Personal portfolio of Yash Jagani, a third-year B.Tech Computer Science and Engineering student at IIIT Vadodara focused on web development, AI, and machine learning.",
  keywords: [
    "Yash Jagani",
    "IIIT Vadodara",
    "Computer Science",
    "Web Developer",
    "Portfolio",
    "Artificial Intelligence",
    "Machine Learning",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.github }],
  openGraph: {
    type: "website",
    title: SITE_CONFIG.title,
    description:
      "Third-year B.Tech CSE student at IIIT Vadodara building modern web experiences and exploring AI & Machine Learning.",
    siteName: "Yash Jagani Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description:
      "Third-year B.Tech CSE student at IIIT Vadodara building modern web experiences and exploring AI & Machine Learning.",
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
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#060913] text-slate-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-blue-400"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

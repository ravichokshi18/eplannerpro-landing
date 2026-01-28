import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ePlannerPro - Stress Less. Schedule Smarter.",
    template: "%s | ePlannerPro",
  },
  description:
    "A comprehensive platform enabling exhibitors to streamline meeting management at trade shows and conferences. Stop juggling spreadsheets and start connecting.",
  keywords: [
    "event planning",
    "meeting scheduling",
    "trade show",
    "conference",
    "exhibitor",
    "B2B meetings",
    "event management",
    "meeting management software",
  ],
  authors: [{ name: "ePlannerPro" }],
  creator: "ePlannerPro",
  publisher: "ePlannerPro Technologies Inc.",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ePlannerPro",
    title: "ePlannerPro - Stress Less. Schedule Smarter.",
    description:
      "A comprehensive platform enabling exhibitors to streamline meeting management at trade shows and conferences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ePlannerPro - Stress Less. Schedule Smarter.",
    description:
      "A comprehensive platform enabling exhibitors to streamline meeting management at trade shows and conferences.",
    creator: "@eplannerpro",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

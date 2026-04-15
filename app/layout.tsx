import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vasanthg.dev"),
  title: "Vasanth G — Full Stack AI Developer",
  description:
    "Full Stack AI Developer specializing in AI chatbots, FastAPI, Flask, Angular, React, Flutter, AWS, and Firebase. Building intelligent, scalable products.",
  keywords: [
    "Full Stack AI Developer",
    "Watsonx AI",
    "FastAPI",
    "Flutter",
    "Angular",
    "React",
    "Python",
    "AWS",
    "Firebase",
    "AI Chatbot",
    "Portfolio",
  ],
  authors: [{ name: "Vasanth G" }],
  creator: "Vasanth G",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vasanthg.dev",
    title: "Vasanth G — Full Stack AI Developer",
    description:
      "Full Stack AI Developer specializing in AI chatbots, FastAPI, Angular, React, Flutter, and cloud platforms.",
    siteName: "Vasanth G Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vasanth G — Full Stack AI Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vasanth G — Full Stack AI Developer",
    description:
      "Full Stack AI Developer specializing in AI chatbots, FastAPI, Angular, React, Flutter, and cloud platforms.",
    creator: "@vasanthg",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

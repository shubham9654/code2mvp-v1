import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Code2MVP - Where Ideas Meet Code—and Investors Meet You",
  description: "Transform your ideas into prototypes and MVPs with our expert development team. From concept to launch, we help startups build scalable products.",
  keywords: ["Code2MVP", "MVP development", "startup", "prototype", "web development", "app development"],
  authors: [{ name: "Code2MVP Team" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Code2MVP - Where Ideas Meet Code",
    description: "Transform your ideas into prototypes and MVPs with expert development",
    url: "https://code2mvp.com",
    siteName: "Code2MVP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Code2MVP - Where Ideas Meet Code",
    description: "Transform your ideas into prototypes and MVPs with expert development",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} font-inter antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

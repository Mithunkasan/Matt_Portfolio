import type { Metadata } from "next";
import { Dancing_Script, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { CustomCursor } from "@/components/common/CustomCursor";
import { StructuredData } from "@/components/common/StructuredData";

const dancingScript = Dancing_Script({
  variable: "--font-cursive",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Matt Engineering Solutions | Global Custom Software Development Company",
  description: "Matt Engineering Solutions specializes in premium custom software development, enterprise applications, ecommerce solutions, SaaS systems, and website development. Supporting clients across India, Finland, UAE, Libya, and the United Kingdom.",
  keywords: [
    "Matt Engineering Solutions",
    "Custom Software Development",
    "Enterprise Applications",
    "Web Applications",
    "Website Development",
    "Ecommerce Solutions",
    "Business Automation",
    "SaaS Products",
    "UI/UX Design",
    "Cloud Solutions",
    "Software company India",
    "Software company Finland",
    "Software company UAE",
    "Software company Libya",
    "Software company United Kingdom"
  ],
  metadataBase: new URL("https://www.mattengineeringsolutions.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Matt Engineering Solutions | Global Software Engineers",
    description: "Architecting custom software, business automation, and high-performance websites for international enterprises.",
    url: "https://www.mattengineeringsolutions.com",
    siteName: "Matt Engineering Solutions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matt Engineering Solutions | Global Software Engineers",
    description: "Premium web solutions, SaaS development, and cloud services for global clients.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <body className={`${dancingScript.variable} ${geistMono.variable} min-h-full flex flex-col font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <ScrollProgress />
          <CustomCursor />
          <StructuredData />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

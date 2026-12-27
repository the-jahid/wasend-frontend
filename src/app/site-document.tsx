import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Funnel_Display, Geist } from "next/font/google";
import { pricing, site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = Funnel_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `Wasend, the WhatsApp AI chatbot builder. No code, no API, ${pricing.freeReplies} AI replies free.`,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.socialTitle,
    description: site.description,
    locale: "en_US",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.socialTitle,
    description: site.description,
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0b4fe8",
  colorScheme: "light",
};

export function SiteDocument({ children, lang = "en" }: { children: React.ReactNode; lang?: string }) {
  return (
    <html lang={lang} id="top" className={`${geistSans.variable} ${display.variable} antialiased`}>
      <body className="min-h-full font-sans">
        <ClerkProvider
          signInUrl="/login"
          signUpUrl="/signup"
          signInFallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/dashboard/chat"
          afterSignOutUrl="/"
          localization={{ signIn: { start: { title: "Sign in to Wasend" } } }}
          appearance={{
            options: { logoImageUrl: site.logoPath, logoLinkUrl: "/" },
            // The auth layout already shows the Wasend logo above both forms.
            signIn: { options: { logoPlacement: "none" } },
            signUp: { options: { logoPlacement: "none" } },
            variables: {
              colorPrimary: "#0b4fe8",
              colorForeground: "#0b1a3b",
              fontFamily: "var(--font-geist-sans), sans-serif",
              borderRadius: "0.8rem",
            },
          }}
        >
          {children}
        </ClerkProvider>
        <Analytics />
      </body>
    </html>
  );
}

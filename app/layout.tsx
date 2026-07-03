import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap"
});

const siteUrl = process.env.SITE_URL ?? "https://marketingwithrashmi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rashmi Shrestha | AI Marketing Expert & Consultant",
    template: "%s | Rashmi Shrestha"
  },
  description:
    "AI marketing consulting for automation, lead generation, content strategy, SEO, paid campaigns, and business growth.",
  openGraph: {
    title: "Rashmi Shrestha | AI Marketing Expert & Consultant",
    description: "Grow faster with AI-powered marketing strategy, automation, and campaign optimization.",
    url: siteUrl,
    siteName: "Rashmi Shrestha",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Rashmi Shrestha | AI Marketing Expert & Consultant",
    description: "AI-powered marketing consulting for growth-focused businesses."
  },
  alternates: { canonical: "/" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: site.name,
              description: "AI marketing consulting, automation, lead generation, content strategy, SEO, and analytics.",
              email: site.email,
              telephone: site.phone,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kathmandu",
                addressCountry: "NP"
              },
              url: site.url
            })
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

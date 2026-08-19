import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FooterWrapper from "@/components/FooterWrapper";

const siteUrl = "https://neil-portfolio-liard.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Neil John Gonzales | Senior CMS Developer",
    template: "%s | Neil John Gonzales",
  },

  description:
    "Portfolio of Neil John Gonzales — Senior CMS Developer, Digital Experience Specialist, and Full-Stack Web Developer specializing in Drupal, Sitecore, WordPress, AEM, React, Next.js, PHP, cloud, and enterprise web development.",

  keywords: [
    "Neil John Gonzales",
    "Senior CMS Developer",
    "CMS Developer",
    "Drupal Developer",
    "Drupal",
    "Sitecore Developer",
    "Sitecore",
    "WordPress Developer",
    "WordPress",
    "AEM",
    "Adobe Experience Manager",
    "Digital Experience Specialist",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "PHP Developer",
    "Web Developer Philippines",
    "CMS Developer Philippines",
  ],

  authors: [
    {
      name: "Neil John Gonzales",
      url: siteUrl,
    },
  ],

  creator: "Neil John Gonzales",

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Neil John Gonzales",
    title: "Neil John Gonzales | Senior CMS Developer",
    description:
      "Senior CMS Developer and Digital Experience Specialist specializing in enterprise CMS, web development, and digital experience.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Neil John Gonzales | Senior CMS Developer",
    description:
      "Senior CMS Developer and Digital Experience Specialist specializing in enterprise CMS, web development, and digital experience.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <FooterWrapper />
      </body>
    </html>
  );
}
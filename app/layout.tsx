import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FooterWrapper from "@/components/FooterWrapper";

export const metadata: Metadata = {
  title: {
    default: "Neil John Gonzales | Senior CMS Developer",
    template: "%s | Neil John Gonzales",
  },
  description:
    "Portfolio of Neil John Gonzales — Senior CMS Developer, Digital Experience Specialist, and Full-Stack Web Developer with experience across Drupal, Sitecore, WordPress, AEM, React, Next.js, PHP, cloud, and enterprise web development.",
  keywords: [
    "Senior CMS Developer",
    "CMS Developer",
    "Drupal Developer",
    "Sitecore Developer",
    "WordPress Developer",
    "Digital Experience Specialist",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "PHP Developer",
  ],
  authors: [
    {
      name: "Neil John Gonzales",
    },
  ],
  creator: "Neil John Gonzales",
  // metadataBase: new URL("https://YOUR-DOMAIN.com"),
  openGraph: {
    title: "Neil John Gonzales | Senior CMS Developer",
    description:
      "Senior CMS Developer and Digital Experience Specialist specializing in enterprise CMS, web development, and digital experience.",
    type: "website",
    locale: "en_US",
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
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <FooterWrapper />
      </body>
    </html>
  );
}
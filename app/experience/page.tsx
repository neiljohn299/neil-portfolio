import type { Metadata } from "next";
import ExperienceTimeline from "@/components/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Professional Experience",
  description:
    "Explore Neil John Gonzales' professional experience across enterprise CMS, Drupal, WordPress, web development, cloud environments, digital operations, and engineering leadership.",
  keywords: [
    "Neil John Gonzales",
    "Professional Experience",
    "CMS Developer Experience",
    "Drupal Developer",
    "Sitecore",
    "WordPress",
    "Web Development",
    "AWS",
    "Jenkins",
    "Engineering Leadership",
    "Development Manager",
  ],
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "Professional Experience | Neil John Gonzales",
    description:
      "Professional experience across enterprise CMS, web development, cloud environments, digital operations, and engineering leadership.",
    url: "/experience",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Experience | Neil John Gonzales",
    description:
      "Explore Neil John Gonzales' experience across CMS, web development, cloud, and engineering leadership.",
  },
};

export default function ExperiencePage() {
  return (
    <main>
      <ExperienceTimeline />
    </main>
  );
}
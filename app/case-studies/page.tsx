import CaseStudyCard from "@/components/CaseStudyCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore Neil John Gonzales' case studies across Sitecore, Drupal, WordPress, AEM-to-Drupal migration support, and engineering management.",
  keywords: [
    "Neil John Gonzales",
    "CMS Developer Case Studies",
    "Drupal Case Study",
    "Sitecore Case Study",
    "WordPress Case Study",
    "AEM to Drupal Migration",
    "CMS Migration",
    "Enterprise CMS",
    "Digital Experience",
    "Web Development",
    "Engineering Management",
    "Engineering Leadership",
    "Enterprise Web Development",
  ],
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Case Studies | Neil John Gonzales",
    description:
      "Explore enterprise CMS, web development, CMS migration, and engineering management case studies from Neil John Gonzales.",
    url: "/case-studies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | Neil John Gonzales",
    description:
      "Explore case studies across Sitecore, Drupal, WordPress, AEM-to-Drupal migration support, and engineering management.",
  },
};


const caseStudies = [
  {
    number: "01",
    title: "Enterprise Sitecore CMS Operations",
    description:
      "Enterprise Sitecore support across multiple regions, covering CMS operations, troubleshooting, QA, documentation, and delivery coordination.",
    technologies: [
      "Sitecore",
      "CMS Operations",
      "QA",
      "Troubleshooting",
    ],
    href: "/case-studies/sitecore",
  },
  {
    number: "02",
    title: "Enterprise Drupal Development & Production Support",
    description:
      "Enterprise Drupal development and production support involving AWS, Jenkins CI/CD, SQL, ReactJS, and WordPress.",
    technologies: [
      "Drupal",
      "AWS",
      "Jenkins",
      "ReactJS",
      "SQL",
    ],
    href: "/case-studies/drupal",
  },
  {
    number: "03",
    title: "AEM → Drupal Migration",
    description:
      "Experience contributing to an enterprise CMS migration from Adobe Experience Manager to Drupal as part of a development team.",
    technologies: [
      "AEM",
      "Drupal",
      "CMS Migration",
    ],
    href: "/case-studies/aem-drupal",
  },
  {
    number: "04",
    title: "Enterprise WordPress Support",
    description:
      "Enterprise WordPress maintenance and support involving core, plugin, PHP, SQL, documentation, and production-related activities.",
    technologies: [
      "WordPress",
      "PHP",
      "SQL",
      "CMS Support",
    ],
    href: "/case-studies/wordpress",
  },
  {
    number: "05",
    title: "Engineering Team & Delivery Management",
    description:
      "Engineering leadership covering team management, project coordination, Agile workflows, tooling standardization, hiring, onboarding, and stakeholder communication.",
    technologies: [
      "Leadership",
      "Agile",
      "Jira",
      "GitHub",
      "Jenkins",
      "AWS",
    ],
    href: "/case-studies/engineering-management",
  },
];

export default function CaseStudiesPage() {
  return (
    <main>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Portfolio
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            Case Studies
          </h1>

          <p className="mt-8 text-lg leading-8 text-zinc-600">
            Selected examples of enterprise CMS development, digital
            experience operations, CMS migration, and engineering leadership.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-8">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard
              key={caseStudy.href}
              number={caseStudy.number}
              title={caseStudy.title}
              description={caseStudy.description}
              technologies={caseStudy.technologies}
              href={caseStudy.href}
            />
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Professional Focus
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              CMS development with an understanding of the bigger picture.
            </h2>

            <p className="mt-6 leading-8 text-zinc-600">
              My experience spans CMS implementation, development, production
              support, cloud environments, migration, quality processes, and
              engineering team leadership.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
import Link from "next/link";
import CaseStudyCard from "@/components/CaseStudyCard";

const featuredCaseStudies = [
  {
    number: "01",
    title: "Enterprise Sitecore CMS Operations",
    description:
      "Supported enterprise Sitecore projects across APAC, EMEA, LATAM, and Russian regions, including CMS implementation, troubleshooting, QA, production quality, documentation, and international team support.",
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
      "Worked with enterprise Drupal and WordPress environments, including development, production support, Jenkins CI/CD, AWS infrastructure, SQL, ReactJS, and CMS migration activities.",
    technologies: [
      "Drupal",
      "AWS",
      "Jenkins",
      "ReactJS",
    ],
    href: "/case-studies/drupal",
  },
  {
    number: "03",
    title: "AEM → Drupal Migration",
    description:
      "Participated in an enterprise migration from Adobe Experience Manager to Drupal, gaining experience in CMS migration and the transition between enterprise content platforms.",
    technologies: [
      "AEM",
      "Drupal",
      "CMS Migration",
    ],
    href: "/case-studies/aem-drupal",
  },
];

export default function FeaturedCaseStudies() {
  return (
    <section className="border-t border-zinc-200 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Selected Work
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl">
              Experience backed by real projects.
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-600">
              A selection of enterprise CMS and digital experience work from
              my professional career.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="shrink-0 text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            View all case studies →
          </Link>
        </div>

        <div className="mt-12">
          {featuredCaseStudies.map((caseStudy) => (
            <CaseStudyCard
              key={caseStudy.number}
              {...caseStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
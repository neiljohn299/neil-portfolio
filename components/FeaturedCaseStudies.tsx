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
    <section className="border-t border-zinc-200 py-20 dark:border-zinc-800 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
              Experience backed by real projects.
            </h2>

            <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-lg sm:leading-8">
              A selection of enterprise CMS and digital experience work from
              my professional career.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="w-fit shrink-0 text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
          >
            View all case studies →
          </Link>
        </div>

        <div className="mt-10 sm:mt-12">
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
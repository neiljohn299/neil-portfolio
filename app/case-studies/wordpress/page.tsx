import type { Metadata } from "next";
import CaseStudyNavigation from "@/components/CaseStudyNavigation";

export const metadata: Metadata = {
  title: "Enterprise WordPress Support & Platform Maintenance",
  description:
    "Case study of Neil John Gonzales' enterprise WordPress experience covering core, plugin, and PHP upgrades, SQL, Amazon Linux 2, production support, server operations, and CMS maintenance.",
  keywords: [
    "WordPress Developer",
    "WordPress Development",
    "Enterprise WordPress",
    "WordPress Support",
    "WordPress Maintenance",
    "WordPress Upgrades",
    "PHP",
    "SQL",
    "Amazon Linux 2",
    "Linux",
    "Production Support",
    "Server Operations",
    "CMS Development",
    "Enterprise Web Development",
    "Neil John Gonzales",
  ],
  alternates: {
    canonical: "/case-studies/wordpress",
  },
  openGraph: {
    title:
      "Enterprise WordPress Support & Platform Maintenance | Neil John Gonzales",
    description:
      "Enterprise WordPress experience covering platform upgrades, PHP maintenance, SQL, Amazon Linux 2, production support, and server operations.",
    url: "/case-studies/wordpress",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Enterprise WordPress Support & Platform Maintenance | Neil John Gonzales",
    description:
      "WordPress case study covering enterprise maintenance, PHP upgrades, production support, SQL, and Linux environments.",
  },
};

export default function WordPressCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Case Study · 04
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            Enterprise WordPress Support
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-xl sm:leading-9">
            Supporting enterprise WordPress environments alongside Drupal
            development, platform upgrades, PHP maintenance, SQL work, and
            production operations.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-4 md:gap-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Role
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Software Developer — Drupal
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Company
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Yondu, Inc.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Platform
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              WordPress
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Environment
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Enterprise Web Applications
            </p>
          </div>
        </div>
      </section>

      {/* Context */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Project Context
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Supporting WordPress alongside enterprise Drupal development.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              At Yondu, Inc., my primary role was focused on Drupal development,
              while also supporting enterprise WordPress applications and
              websites.
            </p>

            <p>
              My WordPress responsibilities included platform maintenance,
              core and plugin upgrades, PHP version upgrades, production
              support, and work within Amazon Linux 2 environments.
            </p>

            <p>
              This provided practical experience working across multiple CMS
              platforms and understanding the operational requirements involved
              in maintaining enterprise websites.
            </p>
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              My Role
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Platform maintenance, upgrades, and production support.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              My WordPress work focused on maintaining enterprise websites and
              supporting platform changes while keeping application
              environments stable.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
            {[
              "Maintained and supported enterprise WordPress applications and websites.",
              "Performed WordPress core upgrades.",
              "Performed WordPress plugin upgrades.",
              "Supported PHP version upgrades.",
              "Performed upgrades within Amazon Linux 2 environments.",
              "Supported production environments and application maintenance.",
              "Developed and optimized SQL queries for backend operations, reporting, and system enhancements.",
              "Created technical documentation and knowledge transfer materials for system upgrades and maintenance procedures.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8"
              >
                <p className="font-medium leading-7 text-zinc-950 dark:text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WordPress Maintenance */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Platform Maintenance
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Keeping WordPress environments current and supported.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              I supported WordPress core and plugin upgrades as part of ongoing
              enterprise website maintenance.
            </p>

            <p>
              I also supported PHP version upgrades within Amazon Linux 2
              environments, requiring attention to application compatibility
              and the stability of existing production systems.
            </p>

            <div className="flex flex-wrap gap-3 pt-3">
              {[
                "WordPress Core",
                "WordPress Plugins",
                "PHP Upgrades",
                "Amazon Linux 2",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SQL & Backend Work */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Database & Backend
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Supporting the systems behind the CMS.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              My work also included developing and optimizing SQL queries for
              backend operations, reporting, and system enhancements.
            </p>

            <p>
              This provided experience working beyond the CMS interface and
              understanding how database operations support enterprise web
              applications.
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-2">
              {[
                "SQL Queries",
                "Backend Operations",
                "Reporting",
                "System Enhancements",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="font-medium text-zinc-950 dark:text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Production Support */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Production Support
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Maintaining enterprise websites in production environments.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              WordPress support was part of the broader application maintenance
              responsibilities within the enterprise environment. This
              included platform upgrades, PHP maintenance, troubleshooting, and
              production-related support.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
            {[
              {
                title: "Platform",
                description:
                  "Maintaining WordPress core and plugin components.",
              },
              {
                title: "Runtime",
                description:
                  "Supporting PHP upgrades within Amazon Linux 2 environments.",
              },
              {
                title: "Production",
                description:
                  "Supporting enterprise websites and maintenance activities in production environments.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8"
              >
                <h3 className="text-xl font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-CMS Experience */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Cross-CMS Experience
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Drupal and WordPress within the same enterprise experience.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              Working across Drupal and WordPress broadened my understanding of
              enterprise CMS development and support, allowing me to adapt to
              different platform architectures, maintenance requirements, and
              production environments.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                CMS 01
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Drupal
              </h3>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                <li>• Enterprise development</li>
                <li>• Production support</li>
                <li>• Jenkins CI/CD</li>
                <li>• AWS infrastructure</li>
                <li>• ReactJS integration</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                CMS 02
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                WordPress
              </h3>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                <li>• Enterprise website support</li>
                <li>• Core upgrades</li>
                <li>• Plugin upgrades</li>
                <li>• PHP upgrades</li>
                <li>• Amazon Linux 2</li>
                <li>• SQL-related work</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Documentation
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Turning maintenance work into reusable knowledge.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              I created technical documentation and knowledge transfer
              materials covering system upgrades and maintenance procedures.
              This helped preserve operational knowledge and support consistent
              technical processes.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Technical Documentation",
                "Knowledge Transfer Materials",
                "Upgrade Procedures",
                "Maintenance Procedures",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="font-medium text-zinc-950 dark:text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Outcome
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Building practical experience across enterprise CMS platforms.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              Supporting WordPress alongside my primary Drupal responsibilities
              strengthened my ability to work across different CMS platforms
              while maintaining focus on application stability, upgrades,
              production support, and technical operations.
            </p>

            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              It also reinforced the importance of understanding the underlying
              application environment, including PHP, databases, operating
              systems, and production processes.
            </p>

            <blockquote className="mt-8 border-l-4 border-zinc-300 pl-6 text-lg leading-8 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 sm:text-xl sm:leading-9">
              Supporting an enterprise CMS requires more than managing the
              platform itself. It also requires understanding the application,
              runtime environment, database, and operational processes around
              it.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
                Technology
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4">
                Relevant technologies and environments.
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-3">
              {[
                "WordPress",
                "PHP",
                "SQL",
                "Drupal",
                "Amazon Linux 2",
                "AWS",
                "Jenkins",
                "CI/CD",
                "Git",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            What I Learned
          </p>

          <blockquote className="mt-5 max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-6 sm:text-3xl md:text-4xl">
            Working across CMS platforms makes it easier to focus on the
            underlying delivery problem rather than becoming dependent on one
            particular platform.
          </blockquote>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            Supporting both Drupal and WordPress strengthened my ability to
            adapt to different CMS architectures while keeping the focus on
            maintainability, production stability, and the needs of the
            application.
          </p>
        </div>
      </section>

      {/* Navigation */}
      <CaseStudyNavigation
        previous={{
          label: "AEM → Drupal",
          href: "/case-studies/aem-drupal",
        }}
        next={{
          label: "Engineering Management",
          href: "/case-studies/engineering-management",
        }}
      />
    </main>
  );
}
import type { Metadata } from "next";
import CaseStudyNavigation from "@/components/CaseStudyNavigation";

export const metadata: Metadata = {
  title: "AEM → Drupal Migration Support",
  description:
    "Case study of Neil John Gonzales' Drupal-side contribution to an enterprise AEM-to-Drupal migration, including Drupal development, content mapping, QA collaboration, project coordination, migration support, and documentation.",
  keywords: [
    "AEM to Drupal",
    "AEM to Drupal Migration",
    "Drupal Migration",
    "Drupal Developer",
    "Drupal Development",
    "Drupal CMS",
    "Content Mapping",
    "CMS Migration",
    "Migration Support",
    "QA Collaboration",
    "Adobe Experience Manager",
    "AEM",
    "Enterprise Drupal",
    "Neil John Gonzales",
  ],
  alternates: {
    canonical: "/case-studies/aem-drupal",
  },
  openGraph: {
    title: "AEM → Drupal Migration Support | Neil John Gonzales",
    description:
      "Drupal-side experience supporting an enterprise AEM-to-Drupal migration through Drupal development, content mapping, QA collaboration, coordination, and documentation.",
    url: "/case-studies/aem-drupal",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "AEM → Drupal Migration Support | Neil John Gonzales",
    description:
      "Drupal-side contribution to an enterprise AEM-to-Drupal migration, covering development, content mapping, QA collaboration, and documentation.",
  },
};

export default function AemDrupalCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Case Study · 03
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            AEM → Drupal Migration Support
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-xl sm:leading-9">
            Contributing to the Drupal side of an enterprise CMS migration
            from Adobe Experience Manager (AEM) to Drupal.
          </p>
        </div>
      </section>

      {/* Project Overview */}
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
              Migration
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Adobe Experience Manager → Drupal
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Responsibility
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Drupal-side Contribution
            </p>
          </div>
        </div>
      </section>

      {/* Migration Context */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Migration Context
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Supporting the Drupal side of an enterprise CMS transition.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              As part of an enterprise migration initiative from Adobe
              Experience Manager (AEM) to Drupal, I contributed specifically to
              the Drupal side of the migration.
            </p>

            <p>
              The AEM-side work was handled by other team members. My
              responsibility focused on supporting the Drupal implementation,
              translating migration requirements into Drupal development work,
              and coordinating with the people involved throughout the
              migration process.
            </p>

            <p>
              This required close collaboration with QA, project management,
              and other migration stakeholders to help ensure that the Drupal
              implementation aligned with the expected requirements.
            </p>
          </div>
        </div>
      </section>

      {/* My Contribution */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              My Contribution
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Drupal development, mapping, coordination, and documentation.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              My work focused on the Drupal implementation and the
              collaboration required to move the migration forward.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
            {[
              {
                title: "Drupal Development",
                description:
                  "Contributed to the Drupal implementation required for the migration initiative.",
              },
              {
                title: "Content Mapping",
                description:
                  "Worked on mapping content requirements into the Drupal implementation as part of the migration process.",
              },
              {
                title: "QA Collaboration",
                description:
                  "Worked closely with QA to validate the Drupal implementation and identify areas requiring refinement.",
              },
              {
                title: "Project Coordination",
                description:
                  "Coordinated with the project manager and other people involved in the migration to align development activities and requirements.",
              },
              {
                title: "Migration Coordination",
                description:
                  "Participated in discussions and coordination activities related to the Drupal side of the migration.",
              },
              {
                title: "Documentation",
                description:
                  "Created and maintained documentation supporting the migration and Drupal implementation work.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8"
              >
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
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

      {/* Migration Workflow */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Migration Workflow
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Translating migration requirements into Drupal delivery.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              My contribution focused on the Drupal side of the migration,
              working through development, content mapping, QA collaboration,
              coordination, and documentation.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-5">
            {[
              "Migration Requirements",
              "Content Mapping",
              "Drupal Development",
              "QA Collaboration",
              "Documentation",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
              >
                <p className="text-sm font-medium text-zinc-400 dark:text-zinc-500">
                  0{index + 1}
                </p>

                <p className="mt-4 font-semibold text-zinc-950 dark:text-white">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-zinc-400 dark:text-zinc-500">
            Simplified representation of my Drupal-side responsibilities
            during the migration initiative.
          </p>
        </div>
      </section>

      {/* Content Mapping */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Content Mapping
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Translating migration requirements into Drupal.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              Content mapping was an important part of the Drupal-side work,
              helping translate the requirements of the existing platform into
              the target Drupal implementation.
            </p>

            <p>
              This required understanding the expected content structure and
              working with the people involved in the migration to clarify
              requirements and support the Drupal development process.
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-2">
              {[
                "Content Requirements",
                "Content Mapping",
                "Drupal Structure",
                "Requirement Alignment",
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

      {/* QA Collaboration */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Quality Assurance
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Working closely with QA throughout the implementation.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              I collaborated closely with QA as the Drupal-side implementation
              progressed, helping identify issues and refine the implementation
              based on testing and validation feedback.
            </p>

            <p>
              This collaboration helped maintain alignment between the
              migration requirements and the behavior of the Drupal
              implementation.
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-2">
              {[
                "QA Collaboration",
                "Implementation Validation",
                "Issue Identification",
                "Refinement",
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

      {/* Cross-functional Collaboration */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Cross-functional Collaboration
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Coordinating the people behind the migration.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              A CMS migration requires coordination across development,
              quality assurance, project management, and other stakeholders.
              I worked closely with the people involved in the migration to
              keep the Drupal-side work aligned with project requirements.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
            {[
              {
                title: "Project Manager",
                description:
                  "Coordinated with the PM on requirements, priorities, and migration-related activities.",
              },
              {
                title: "QA Team",
                description:
                  "Worked closely with QA to validate the Drupal implementation and address issues.",
              },
              {
                title: "Migration Stakeholders",
                description:
                  "Communicated with the people involved in the migration to clarify requirements and coordinate Drupal-side activities.",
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

      {/* Documentation */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Documentation
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Documenting the migration work.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              Documentation was part of my contribution to the migration,
              helping capture information related to the Drupal implementation
              and provide reusable knowledge for the people involved in the
              project.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Migration Documentation",
                "Drupal Implementation Notes",
                "Technical Information",
                "Knowledge Sharing",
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

      {/* Scope */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-100 px-6 py-10 text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white sm:px-8 sm:py-12 md:px-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Role & Scope
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:mt-4 md:text-4xl">
              Focused on the Drupal side of the migration.
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-8">
              The migration involved multiple teams and responsibilities. My
              contribution was specifically focused on the Drupal side rather
              than the AEM implementation. This allowed me to develop practical
              experience supporting an enterprise CMS transition while working
              within a larger cross-functional migration team.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
                  My Focus
                </p>

                <p className="mt-3 font-semibold text-zinc-950 dark:text-white">
                  Drupal Development & Migration Support
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
                  Collaboration
                </p>

                <p className="mt-3 font-semibold text-zinc-950 dark:text-white">
                  QA, PM & Migration Stakeholders
                </p>
              </div>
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
              Practical experience supporting enterprise CMS migration.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              Contributing to the Drupal side of the AEM → Drupal migration
              strengthened my experience in enterprise Drupal development,
              content mapping, QA collaboration, cross-functional
              coordination, and technical documentation.
            </p>

            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              It also gave me practical exposure to the coordination and
              requirements involved when transitioning between enterprise CMS
              platforms.
            </p>

            <blockquote className="mt-8 border-l-4 border-zinc-300 pl-6 text-lg leading-8 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 sm:text-xl sm:leading-9">
              Successful CMS migration is not only about the destination
              platform. It also requires clear content mapping, development,
              testing, coordination, and documentation across the teams
              involved.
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
                Technology & Practices
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4">
                The tools and practices behind the contribution.
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-3">
              {[
                "Drupal",
                "CMS Migration",
                "Content Mapping",
                "QA Collaboration",
                "Technical Documentation",
                "Cross-functional Coordination",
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
            CMS migration requires more than development. Content mapping,
            quality assurance, communication, and documentation are equally
            important to delivering a successful transition.
          </blockquote>
        </div>
      </section>

      {/* Navigation */}
      <CaseStudyNavigation
        previous={{
          label: "Drupal",
          href: "/case-studies/drupal",
        }}
        next={{
          label: "WordPress",
          href: "/case-studies/wordpress",
        }}
      />
    </main>
  );
}
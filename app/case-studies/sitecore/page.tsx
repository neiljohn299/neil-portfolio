import type { Metadata } from "next";
import CaseStudyNavigation from "@/components/CaseStudyNavigation";

export const metadata: Metadata = {
  title: "Enterprise Sitecore CMS & Digital Content Delivery",
  description:
    "Case study of Neil John Gonzales' enterprise Sitecore experience across international markets, including CMS support, production quality management, troubleshooting, localization, QA, documentation, and technical training.",
  keywords: [
    "Sitecore Developer",
    "Sitecore CMS",
    "Enterprise Sitecore",
    "Sitecore Support",
    "CMS Operations",
    "Digital Experience",
    "CMS Implementation",
    "Quality Assurance",
    "Localization",
    "Multilingual Content",
    "Drupal",
    "Neil John Gonzales",
  ],
  alternates: {
    canonical: "/case-studies/sitecore",
  },
  openGraph: {
    title: "Enterprise Sitecore CMS & Digital Content Delivery | Neil John Gonzales",
    description:
      "Enterprise Sitecore experience across international markets, covering CMS support, production quality, troubleshooting, localization, QA, and delivery operations.",
    url: "/case-studies/sitecore",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Sitecore CMS & Digital Content Delivery | Neil John Gonzales",
    description:
      "Sitecore case study covering enterprise CMS support, international delivery, QA, localization, and production quality management.",
  },
};

export default function SitecoreCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Case Study 01
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl">
            Enterprise Sitecore CMS & Digital Content Delivery
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:text-xl">
            Supporting enterprise Sitecore and Drupal delivery across
            international markets through production quality management, CMS
            implementation, troubleshooting, localization, documentation, and
            technical support.
          </p>
        </div>

        {/* Project Snapshot */}
        <div className="mt-12 grid gap-8 border-y border-zinc-200 py-8 dark:border-zinc-800 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Role</p>
            <p className="mt-2 font-medium text-zinc-950 dark:text-white">
              Senior Digital Specialist
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">CMS</p>
            <p className="mt-2 font-medium text-zinc-950 dark:text-white">
              Sitecore
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Period</p>
            <p className="mt-2 font-medium text-zinc-950 dark:text-white">
              Sep 2017 – Jul 2022
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Coverage
            </p>
            <p className="mt-2 font-medium text-zinc-950 dark:text-white">
              APAC · EMEA · LATAM · Russian Regions
            </p>
          </div>
        </div>

        <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
          {/* Context */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Context
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Supporting enterprise CMS delivery across international teams.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              During my time as a Senior Digital Specialist at Datawords
              Philippines, I supported enterprise Sitecore and Drupal projects
              serving APAC, EMEA, LATAM, and Russian regions.
            </p>

            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              My responsibilities extended beyond day-to-day CMS operations. I
              contributed to production quality management, Sitecore project
              support, CMS implementation, troubleshooting, quality assurance,
              localization, documentation, planning, and technical training.
            </p>

            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              Working with international teams required consistent processes,
              clear documentation, structured production planning, and careful
              quality control across different markets and delivery
              requirements.
            </p>
          </section>

          {/* Challenge */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Challenge
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Maintaining consistent quality across regions, languages, and
              delivery teams.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              Supporting enterprise CMS projects across multiple regions
              required maintaining consistent quality standards while working
              with different teams, workflows, content requirements, and
              delivery schedules.
            </p>

            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              The work also involved multilingual content delivery, requiring
              careful coordination between CMS implementation, quality
              assurance, linguistic review, localization, and production
              delivery.
            </p>

            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              A structured approach to planning, documentation, troubleshooting,
              and review helped keep project deliverables aligned with quality
              standards and deadlines.
            </p>
          </section>

          {/* My Role */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              My Role
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Supporting Sitecore delivery from implementation through
              production.
            </h2>

            <ul className="mt-6 space-y-3 text-zinc-600 dark:text-zinc-300">
              {[
                "Led production quality management for enterprise Sitecore and Drupal projects.",
                "Served as lead support for Sitecore projects within the APAC region.",
                "Collaborated with international teams supporting projects across APAC, EMEA, LATAM, and Russian regions.",
                "Assisted team members with CMS implementation and technical issue resolution.",
                "Troubleshot CMS-related issues and supported teams in resolving technical problems.",
                "Ensured project deliverables met established quality standards and production deadlines.",
                "Conducted quality assurance and linguistic reviews for Sitecore deliverables.",
                "Managed multilingual newsletter localization projects across 13 languages.",
                "Prepared project estimations, task planning, and production schedules.",
                "Developed operational guidelines and workflow procedures for Sitecore and Drupal projects.",
                "Created Confluence documentation and onboarding manuals for projects and team members.",
                "Facilitated onboarding sessions and technical training programs for newly hired employees.",
              ].map((item) => (
                <li key={item} className="flex gap-3 leading-7">
                  <span
                    aria-hidden="true"
                    className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Delivery Workflow */}
<section>
  <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
    Delivery Approach
  </p>

  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
    Structured workflows for CMS delivery and quality review.
  </h2>

  <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
    My work involved different delivery workflows depending on the type of
    project activity. CMS production followed a structured implementation and
    quality process, while linguistic reviews followed a dedicated review
    workflow.
  </p>

  {/* CMS Production Workflow */}
  <div className="mt-10">
    <p className="text-sm font-medium text-zinc-950 dark:text-white">
      CMS & Production Workflow
    </p>

    <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
      <div className="flex min-w-[760px] items-center justify-between gap-4 text-center text-sm text-zinc-950 dark:text-white">
        <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          Project Request
        </span>

        <span className="text-zinc-400">→</span>

        <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          Project Planning
        </span>

        <span className="text-zinc-400">→</span>

        <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          CMS Implementation
        </span>

        <span className="text-zinc-400">→</span>

        <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          QA
        </span>

        <span className="text-zinc-400">→</span>

        <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          Production Delivery
        </span>
      </div>
    </div>
  </div>

      {/* Linguistic Review Workflow */}
      <div className="mt-10">
        <p className="text-sm font-medium text-zinc-950 dark:text-white">
          Linguistic Review Workflow
        </p>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
          <div className="flex min-w-[680px] items-center justify-between gap-4 text-center text-sm text-zinc-950 dark:text-white">
            <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              Request
            </span>

            <span className="text-zinc-400">→</span>

            <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              Project Received
            </span>

            <span className="text-zinc-400">→</span>

            <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              Linguistic Check
            </span>

            <span className="text-zinc-400">→</span>

            <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              Review Completed
            </span>

            <span className="text-zinc-400">→</span>

            <span className="rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              Sent to Counterpart
            </span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
          Linguistic reviews followed a dedicated process separate from the
          standard CMS production workflow, ensuring localized content was checked
          before being returned to the relevant counterpart.
        </p>
      </div>
    </section>

          {/* Localization */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Multilingual Delivery
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Coordinating digital content across 13 languages.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              In addition to enterprise CMS delivery, I managed multilingual
              newsletter localization projects covering 13 languages. This
              required coordinating content production, localization,
              linguistic review, quality assurance, and delivery requirements.
            </p>

            <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Multilingual Newsletter Localization
                  </p>

                  <p className="mt-2 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    13 Languages
                  </p>
                </div>

                <p className="max-w-md text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                  Coordinating localization and quality review while maintaining
                  consistent content and delivery standards across multiple
                  languages.
                </p>
              </div>
            </div>
          </section>

          {/* Multi-Region Experience */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Global Delivery
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Experience working across international delivery teams.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              The projects I supported covered multiple international regions,
              requiring coordination across different teams, workflows,
              languages, and delivery requirements.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {["APAC", "EMEA", "LATAM", "Russian Regions"].map((region) => (
                <div
                  key={region}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="font-medium text-zinc-950 dark:text-white">
                    {region}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 leading-8 text-zinc-600 dark:text-zinc-300">
              Within this international environment, I served as lead support
              for APAC Sitecore projects while collaborating with distributed
              teams to maintain delivery quality and project requirements.
            </p>
          </section>

          {/* Planning & Quality */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Production Management
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Combining planning, quality control, and production delivery.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              My responsibilities included preparing project estimations,
              planning tasks, coordinating production schedules, and ensuring
              deliverables met quality standards and deadlines.
            </p>

            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              This production-focused responsibility helped connect technical
              CMS implementation with the operational requirements needed to
              deliver work consistently across enterprise projects.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Estimation",
                  description:
                    "Supporting project estimation and understanding delivery requirements.",
                },
                {
                  title: "Task Planning",
                  description:
                    "Breaking project requirements into manageable production activities.",
                },
                {
                  title: "Quality Control",
                  description:
                    "Reviewing deliverables against quality and deadline requirements.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <h3 className="font-medium text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Documentation */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Knowledge Management
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Turning operational knowledge into repeatable processes.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              I developed operational guidelines, onboarding documentation,
              workflow procedures, Confluence documentation, and onboarding
              manuals for Sitecore and Drupal projects.
            </p>

            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              These materials helped document project workflows and provide
              team members with consistent references for project operations
              and delivery processes.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Operational Guidelines",
                "Workflow Procedures",
                "Confluence Documentation",
                "Project Onboarding Manuals",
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
          </section>

          {/* Training */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Team Enablement
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Supporting new team members through onboarding and training.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              I facilitated onboarding sessions and technical training programs
              for newly hired employees, helping team members understand
              project workflows, CMS processes, and operational requirements.
            </p>
          </section>

          {/* Outcome */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Outcome
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Combining CMS expertise with production discipline.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600 dark:text-zinc-300">
              This experience strengthened my ability to support enterprise CMS
              environments across the full delivery lifecycle, combining CMS
              implementation, troubleshooting, quality assurance,
              localization, planning, documentation, training, and
              international team collaboration.
            </p>

            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              It also established a strong foundation in managing the
              operational side of digital experience delivery, where quality,
              consistency, deadlines, and communication are as important as
              the CMS technology itself.
            </p>

            <blockquote className="mt-8 border-l-4 border-zinc-300 pl-6 text-lg leading-8 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 sm:text-xl sm:leading-9">
              Enterprise CMS delivery is not only about managing content. It
              requires technical problem solving, quality assurance,
              localization, production planning, documentation, and
              collaboration across teams and regions.
            </blockquote>
          </section>

          {/* Technologies */}
          <section>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Technologies & Skills
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Sitecore",
                "Drupal",
                "CMS Operations",
                "CMS Implementation",
                "Technical Troubleshooting",
                "Quality Assurance",
                "Linguistic Review",
                "Localization",
                "Multilingual Content",
                "Confluence",
                "Project Estimation",
                "Task Planning",
                "Production Scheduling",
                "Operational Documentation",
                "Technical Training",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>
      </section>
      
      {/* Learning */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            What I Learned
          </p>

          <blockquote className="mt-5 max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-6 sm:text-3xl md:text-4xl">
            Enterprise CMS delivery is not only about implementation. It
            requires clear processes, consistent quality standards, effective
            communication, and strong collaboration across teams and markets.
          </blockquote>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            Working with international teams and multilingual projects
            strengthened my understanding of how CMS workflows need to support
            different markets, languages, stakeholders, and delivery
            requirements while maintaining consistent quality.
          </p>
        </div>
      </section>

      {/* Navigation */}
            <CaseStudyNavigation
        next={{
          label: "Drupal",
          href: "/case-studies/drupal",
        }}
      />
    </main>
  );
}
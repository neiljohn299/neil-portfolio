import type { Metadata } from "next";
import CaseStudyNavigation from "@/components/CaseStudyNavigation";

export const metadata: Metadata = {
  title: "Engineering Management & Development Team Leadership",
  description:
    "Case study of Neil John Gonzales' engineering management experience leading development teams, coordinating multiple projects, improving Agile workflows, supporting hiring, and strengthening engineering operations.",
  keywords: [
    "Engineering Manager",
    "Development Manager",
    "Engineering Leadership",
    "Technical Leadership",
    "Development Team Lead",
    "Software Development Manager",
    "Team Leadership",
    "Agile",
    "Project Delivery",
    "Developer Management",
    "Technical Screening",
    "Technical Interviews",
    "KPI Reporting",
    "Jira",
    "Confluence",
    "Jenkins",
    "GitHub",
    "AWS",
    "Azure",
    "Neil John Gonzales",
  ],
  alternates: {
    canonical: "/case-studies/engineering-management",
  },
  openGraph: {
    title:
      "Engineering Management & Development Team Leadership | Neil John Gonzales",
    description:
      "Engineering management experience covering development team leadership, project coordination, Agile workflows, hiring, process improvement, and technical operations.",
    url: "/case-studies/engineering-management",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Engineering Management & Development Team Leadership | Neil John Gonzales",
    description:
      "Development management case study covering team leadership, project delivery, Agile, hiring, and engineering operations.",
  },
};

export default function EngineeringManagementCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Case Study · 05
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            Engineering Team & Delivery Management
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-xl sm:leading-9">
            Leading engineering teams, coordinating multiple active projects,
            and improving delivery workflows across people, processes, and
            technology.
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
              Development Manager
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Period
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              July 2024 – June 2026
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Team
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              15 Developers + 14 Interns
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Delivery
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              5 Active Projects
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
              Moving from individual development to engineering leadership.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              As Development Manager at YouCode Technologies Corporation, I
              supervised a team of developers and interns while overseeing
              multiple active projects.
            </p>

            <p>
              The role required balancing people management, technical
              coordination, project delivery, operational requirements, and
              communication with clients and internal stakeholders.
            </p>

            <p>
              I also worked on improving engineering processes and
              standardizing collaboration and delivery tools across the team.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Scope */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Leadership Scope
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Managing people, projects, and engineering operations.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              My responsibilities extended across the full engineering
              lifecycle — from team management and hiring to project
              coordination, process improvement, stakeholder communication, and
              operational support.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Team Leadership",
                description:
                  "Supervised 15 developers and 14 interns while supporting day-to-day engineering activities.",
              },
              {
                title: "Project Delivery",
                description:
                  "Oversaw 5 active projects and coordinated development priorities, resources, and delivery activities.",
              },
              {
                title: "Agile & KPI Reporting",
                description:
                  "Implemented Agile workflows, daily stand-ups, KPI assessments, and end-of-day reporting.",
              },
              {
                title: "Hiring & Onboarding",
                description:
                  "Conducted technical screening and interviews while supporting onboarding and offboarding activities.",
              },
              {
                title: "Engineering Operations",
                description:
                  "Supported infrastructure, deployment planning, operational alignment, and engineering process improvements.",
              },
              {
                title: "Stakeholder Management",
                description:
                  "Coordinated with clients, finance, operations, and external partners to support project and team requirements.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Representative Workflow */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Representative Workflow
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              A simplified view of engineering delivery.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              The following represents a simplified coordination workflow
              associated with the role. It intentionally avoids exposing
              internal company processes.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-5">
            {[
              "Project Planning",
              "Team Assignment",
              "Development",
              "Review & Tracking",
              "Delivery",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-7"
              >
                <span className="text-sm font-medium text-zinc-400 dark:text-zinc-500">
                  0{index + 1}
                </span>

                <h3 className="mt-8 font-semibold text-zinc-950 dark:text-white">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Improvement */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Process Improvement
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Creating more consistent engineering workflows.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              Part of the role involved improving how the engineering team
              worked and documenting processes that could be reused across
              projects.
            </p>

            <p>
              I helped introduce and standardize tools including Jira,
              Confluence, Git, GitHub, and Jenkins while supporting the use of
              AWS and Azure within the engineering environment.
            </p>

            <p>
              I also developed an Internship Handbook to provide a more
              structured onboarding and development experience for interns.
            </p>
          </div>
        </div>
      </section>

      {/* Infrastructure & Delivery */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Technical Operations
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Connecting engineering delivery with technical operations.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              Beyond team and project management, I coordinated activities
              involving development infrastructure, deployment planning, and
              operational alignment.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
            {[
              {
                title: "Infrastructure",
                description:
                  "Coordinated activities involving on-premises server environments and infrastructure setup discussions.",
              },
              {
                title: "Deployment",
                description:
                  "Supported deployment planning and alignment between development activities and operational requirements.",
              },
              {
                title: "Cloud Platforms",
                description:
                  "Standardized and coordinated engineering workflows involving AWS and Azure.",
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

      {/* Cross-functional */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Cross-Functional Leadership
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Engineering leadership goes beyond the development team.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              The position required regular coordination beyond engineering,
              including communication with clients, finance, operations, and
              external partners.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 sm:mt-12 sm:grid-cols-2">
            {[
              "Client communication",
              "Finance coordination",
              "Operations coordination",
              "External partner coordination",
              "Developer management",
              "Technical screening",
              "Onboarding and offboarding",
              "Performance and KPI reporting",
            ].map((item) => (
              <div
                key={item}
                className="border-t border-zinc-200 py-5 dark:border-zinc-800"
              >
                <p className="font-medium text-zinc-950 dark:text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
                Engineering Environment
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4">
                Tools supporting engineering delivery.
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-3">
              {[
                "Jira",
                "Confluence",
                "Git",
                "GitHub",
                "Jenkins",
                "AWS",
                "Azure",
                "Agile",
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

      {/* Outcome */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Outcome
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Expanding from technical execution into engineering leadership.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              The role expanded my experience beyond hands-on development into
              team leadership, project coordination, engineering operations,
              stakeholder management, and process improvement.
            </p>

            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              Managing multiple projects and a large engineering team required
              balancing technical considerations with people, delivery,
              communication, and operational priorities.
            </p>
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
            Engineering leadership is about creating an environment where
            people, processes, and technology work together to deliver
            consistently.
          </blockquote>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            Managing engineers taught me that effective delivery depends not
            only on technical capability, but also on clear expectations,
            communication, structured processes, and giving teams the support
            they need to succeed.
          </p>
        </div>
      </section>

      {/* Navigation */}
      <CaseStudyNavigation
        previous={{
          label: "WordPress",
          href: "/case-studies/wordpress",
        }}
      />
    </main>
  );
}
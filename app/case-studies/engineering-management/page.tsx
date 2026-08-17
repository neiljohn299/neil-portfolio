export default function EngineeringManagementCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Case Study · 05
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            Engineering Team & Delivery Management
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-zinc-600">
            Leading developers, coordinating multiple active projects, and
            improving engineering workflows across people, processes, and
            technology.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Role
            </p>
            <p className="mt-3 font-medium text-zinc-950">
              Development Manager
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Team
            </p>
            <p className="mt-3 font-medium text-zinc-950">
              15 Developers + 14 Interns
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Delivery
            </p>
            <p className="mt-3 font-medium text-zinc-950">
              5 Active Projects
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Environment
            </p>
            <p className="mt-3 font-medium text-zinc-950">
              Agile Engineering
            </p>
          </div>
        </div>
      </section>

      {/* Context */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Project Context
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              Moving from individual development to engineering leadership.
            </h2>
          </div>

          <div className="space-y-6 leading-8 text-zinc-600">
            <p>
              As Development Manager, I was responsible for coordinating
              developers and interns while supporting multiple active projects
              at the same time.
            </p>

            <p>
              The role required balancing technical delivery, people
              management, project coordination, operational requirements, and
              communication with clients and internal stakeholders.
            </p>

            <p>
              I also worked on improving the team's development processes and
              standardizing tools used across engineering activities.
            </p>
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Responsibilities
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              Managing people, delivery, and engineering operations.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Team Leadership",
                description:
                  "Led a team of developers and interns while supporting day-to-day engineering activities.",
              },
              {
                title: "Project Delivery",
                description:
                  "Oversaw multiple active projects and helped coordinate development priorities and delivery.",
              },
              {
                title: "Agile & KPI Reporting",
                description:
                  "Implemented Agile workflows and supported KPI and performance reporting.",
              },
              {
                title: "Hiring & Onboarding",
                description:
                  "Participated in technical screening, onboarding, and offboarding activities.",
              },
              {
                title: "Engineering Tooling",
                description:
                  "Standardized Jira, Confluence, Git, GitHub, Jenkins, AWS, and Azure workflows.",
              },
              {
                title: "Client & Stakeholder Coordination",
                description:
                  "Participated in client meetings and coordinated with finance, operations, and external partners.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-zinc-200 p-6"
              >
                <h3 className="text-lg font-semibold text-zinc-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Representative Workflow */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Representative Workflow
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              A simplified view of engineering delivery.
            </h2>

            <p className="mt-6 leading-8 text-zinc-600">
              The following represents the general coordination workflow
              associated with the role. It is intentionally simplified and
              does not expose internal company processes.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {[
              "Project Planning",
              "Team Assignment",
              "Development",
              "Review & Tracking",
              "Delivery",
            ].map((step, index) => (
              <div
                key={step}
                className="relative rounded-2xl border border-zinc-200 p-6"
              >
                <span className="text-sm font-medium text-zinc-400">
                  0{index + 1}
                </span>

                <h3 className="mt-8 font-semibold text-zinc-950">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Improvements */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Process Improvement
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              Creating more consistent engineering workflows.
            </h2>
          </div>

          <div className="space-y-6 leading-8 text-zinc-600">
            <p>
              Part of the role involved improving how the engineering team
              worked and documenting processes that could be reused across
              projects.
            </p>

            <p>
              I helped standardize development and collaboration tools
              including Jira, Confluence, Git, GitHub, and Jenkins, while also
              coordinating the use of AWS and Azure within the engineering
              environment.
            </p>

            <p>
              I also created an Internship Handbook to provide a more
              structured onboarding and development experience for interns.
            </p>
          </div>
        </div>
      </section>

      {/* Cross-functional */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Cross-Functional Leadership
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              Engineering leadership goes beyond writing code.
            </h2>

            <p className="mt-6 leading-8 text-zinc-600">
              The position required regular coordination beyond the
              development team, including communication with clients, finance,
              operations, and external partners.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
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
                className="border-t border-zinc-200 py-5"
              >
                <p className="font-medium text-zinc-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                Engineering Environment
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                Tools used to support delivery.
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
                  className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            What I Learned
          </p>

          <blockquote className="mt-6 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
            Engineering leadership is about creating an environment where
            people, processes, and technology work together to deliver
            consistently.
          </blockquote>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/case-studies/wordpress"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            ← Previous: WordPress
          </a>

          <a
            href="/case-studies"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            All Case Studies
          </a>

          <a
            href="/"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            Back to Home →
          </a>
        </div>
      </section>
    </main>
  );
}
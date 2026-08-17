export default function DrupalCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Case Study · 02
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            Enterprise Drupal Development & Production Support
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-zinc-600">
            Enterprise CMS development and production support across Drupal,
            WordPress, cloud infrastructure, CI/CD, SQL, and frontend
            integration.
          </p>
        </div>
      </section>

      {/* Project Overview */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Role
            </p>

            <p className="mt-3 font-medium text-zinc-950">
              Software Developer — Drupal
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Environment
            </p>

            <p className="mt-3 font-medium text-zinc-950">
              Enterprise CMS
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Period
            </p>

            <p className="mt-3 font-medium text-zinc-950">
              2022 — 2024
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Project Overview
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
              Working across the CMS and application stack.
            </h2>
          </div>

          <div className="space-y-6 leading-8 text-zinc-600">
            <p>
              At Yondu, I worked as a Software Developer specializing in
              Drupal, supporting enterprise Drupal and WordPress environments.
            </p>

            <p>
              My responsibilities extended beyond CMS development into
              production support, CI/CD workflows, cloud infrastructure,
              database work, frontend integration, and technical
              documentation.
            </p>

            <p>
              This experience gave me practical exposure to the different
              layers involved in operating enterprise web applications.
            </p>
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              My Role
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              Development, support, and delivery.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              "Enterprise Drupal development and support",
              "Enterprise WordPress support",
              "Jenkins CI/CD workflows",
              "AWS EC2 infrastructure support",
              "Auto Scaling Groups and health checks",
              "SQL and database-related work",
              "ReactJS codebase contribution",
              "WordPress core, plugin, and PHP upgrades",
              "Technical documentation",
              "Server access and deployment-related activities",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-zinc-200 p-6"
              >
                <p className="font-medium text-zinc-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Representative Workflow */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Workflow
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              From development to production support.
            </h2>

            <p className="mt-6 leading-8 text-zinc-600">
              A simplified representation of the type of workflow involved in
              enterprise CMS development and production support.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {[
              "Development",
              "Code Review",
              "CI/CD",
              "Environment Validation",
              "Production Support",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-2xl border border-zinc-200 p-6"
              >
                <p className="text-sm font-medium text-zinc-400">
                  0{index + 1}
                </p>

                <p className="mt-4 font-semibold text-zinc-950">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-zinc-400">
            Simplified representative workflow based on the responsibilities
            described in my professional experience.
          </p>
        </div>
      </section>

      {/* Technology */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                Technology
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                The stack behind the work.
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-3">
              {[
                "Drupal",
                "WordPress",
                "PHP",
                "ReactJS",
                "SQL",
                "AWS",
                "EC2",
                "Auto Scaling",
                "Jenkins",
                "Git",
                "CI/CD",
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

      {/* Migration */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="rounded-3xl bg-zinc-950 px-8 py-12 text-white md:px-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
              Additional Experience
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              AEM → Drupal migration
            </h2>

            <p className="mt-6 max-w-3xl leading-8 text-zinc-300">
              My experience at Yondu also included participation in an
              enterprise migration from Adobe Experience Manager to Drupal.
              This added practical exposure to the challenges involved when
              transitioning between enterprise CMS platforms.
            </p>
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
            Enterprise CMS development is not just about building features.
            It also requires understanding deployment, infrastructure,
            production support, and the systems around the application.
          </blockquote>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/case-studies/sitecore"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            ← Previous: Sitecore
          </a>

          <a
            href="/case-studies"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            All Case Studies
          </a>

          <a
            href="/case-studies/aem-drupal"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            Next: AEM → Drupal →
          </a>
        </div>
      </section>
    </main>
  );
}
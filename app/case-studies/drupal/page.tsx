export default function DrupalCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Case Study · 02
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            Enterprise Drupal Development & Production Support
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-xl sm:leading-9">
            Enterprise CMS development and production support across Drupal,
            WordPress, cloud infrastructure, CI/CD, SQL, and frontend
            integration.
          </p>
        </div>
      </section>

      {/* Project Overview */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-3 md:gap-12">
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
              Environment
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Enterprise CMS
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Period
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              2022 — 2024
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Project Overview
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4">
              Working across the CMS and application stack.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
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
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              My Role
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Development, support, and delivery.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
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
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8"
              >
                <p className="font-medium text-zinc-950 dark:text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Representative Workflow */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Workflow
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              From development to production support.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-8">
              A simplified representation of the type of workflow involved in
              enterprise CMS development and production support.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-5">
            {[
              "Development",
              "Code Review",
              "CI/CD",
              "Environment Validation",
              "Production Support",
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
            Simplified representative workflow based on the responsibilities
            described in my professional experience.
          </p>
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
                  className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Experience */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-100 px-6 py-10 text-zinc-950 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-white sm:px-8 sm:py-12 md:px-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Additional Experience
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:mt-4 md:text-4xl">
              AEM → Drupal migration
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-8">
              My experience at Yondu also included participation in an
              enterprise migration from Adobe Experience Manager to Drupal.
              This added practical exposure to the challenges involved when
              transitioning between enterprise CMS platforms.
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
            Enterprise CMS development is not just about building features.
            It also requires understanding deployment, infrastructure,
            production support, and the systems around the application.
          </blockquote>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-12 sm:px-6 sm:py-16 md:flex-row md:items-center md:justify-between">
          <a
            href="/case-studies/sitecore"
            className="text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
          >
            ← Previous: Sitecore
          </a>

          <a
            href="/case-studies"
            className="text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
          >
            All Case Studies
          </a>

          <a
            href="/case-studies/aem-drupal"
            className="text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
          >
            Next: AEM → Drupal →
          </a>
        </div>
      </section>
    </main>
  );
}
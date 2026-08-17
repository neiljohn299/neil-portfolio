export default function WordPressCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Case Study · 04
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            Enterprise WordPress Support
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-zinc-600">
            Supporting enterprise WordPress environments alongside Drupal
            development, production operations, PHP upgrades, and database
            work.
          </p>
        </div>
      </section>

      {/* Overview */}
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
              Platform
            </p>

            <p className="mt-3 font-medium text-zinc-950">
              WordPress
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Environment
            </p>

            <p className="mt-3 font-medium text-zinc-950">
              Enterprise Web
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

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
              Supporting another major enterprise CMS.
            </h2>
          </div>

          <div className="space-y-6 leading-8 text-zinc-600">
            <p>
              Alongside my Drupal responsibilities, I worked with enterprise
              WordPress environments and supported the maintenance and
              technical operation of WordPress-based websites.
            </p>

            <p>
              This included working with WordPress core, plugins, PHP
              upgrades, SQL, documentation, and production-related activities.
            </p>

            <p>
              Working across both Drupal and WordPress strengthened my ability
              to adapt to different CMS architectures and operational
              requirements.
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
              Maintenance, upgrades, and production support.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              "Supported enterprise WordPress environments",
              "Worked with WordPress core upgrades",
              "Worked with WordPress plugin upgrades",
              "Supported PHP upgrades",
              "Performed SQL-related development and support work",
              "Created and maintained technical documentation",
              "Worked with production environments",
              "Supported CMS-related troubleshooting",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-zinc-200 p-6"
              >
                <p className="font-medium leading-7 text-zinc-950">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CMS Comparison */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Cross-CMS Experience
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
              Drupal and WordPress in the same enterprise environment.
            </h2>

            <p className="mt-6 leading-8 text-zinc-600">
              Working with multiple CMS platforms helped broaden my
              understanding of enterprise web development beyond a single
              technology ecosystem.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-zinc-200 p-8">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
                CMS 01
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                Drupal
              </h3>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-zinc-600">
                <li>• Enterprise development</li>
                <li>• Production support</li>
                <li>• Jenkins CI/CD</li>
                <li>• AWS infrastructure</li>
                <li>• ReactJS integration</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-zinc-200 p-8">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
                CMS 02
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                WordPress
              </h3>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-zinc-600">
                <li>• Enterprise website support</li>
                <li>• Core upgrades</li>
                <li>• Plugin upgrades</li>
                <li>• PHP upgrades</li>
                <li>• SQL-related work</li>
              </ul>
            </div>
          </div>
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
                Relevant technologies.
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-3">
              {[
                "WordPress",
                "PHP",
                "SQL",
                "Drupal",
                "AWS",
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

      {/* Learning */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            What I Learned
          </p>

          <blockquote className="mt-6 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
            Working across CMS platforms makes it easier to focus on the
            underlying delivery problem rather than becoming dependent on one
            particular platform.
          </blockquote>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/case-studies/aem-drupal"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            ← Previous: AEM → Drupal
          </a>

          <a
            href="/case-studies"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            All Case Studies
          </a>

          <a
            href="/case-studies/engineering-management"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            Next: Engineering Management →
          </a>
        </div>
      </section>
    </main>
  );
}
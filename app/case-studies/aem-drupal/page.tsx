export default function AemDrupalCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Case Study · 03
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            AEM → Drupal Migration
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-zinc-600">
            Experience supporting an enterprise migration from Adobe
            Experience Manager to Drupal.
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
              Migration
            </p>

            <p className="mt-3 font-medium text-zinc-950">
              Adobe Experience Manager → Drupal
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
              Moving between enterprise CMS platforms.
            </h2>
          </div>

          <div className="space-y-6 leading-8 text-zinc-600">
            <p>
              During my time working with enterprise Drupal environments, I
              participated in an AEM-to-Drupal migration activity.
            </p>

            <p>
              The experience provided exposure to the transition between two
              enterprise content management platforms and the technical
              considerations involved when moving toward a Drupal-based
              environment.
            </p>

            <p>
              My contribution was as part of the development team rather than
              as the overall migration architect or project owner.
            </p>
          </div>
        </div>
      </section>

      {/* My Contribution */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              My Contribution
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              Working within the Drupal migration environment.
            </h2>

            <p className="mt-6 leading-8 text-zinc-600">
              My role was connected to the Drupal development side of the
              migration, building on my broader experience supporting
              enterprise Drupal applications.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              "Worked within an enterprise Drupal development environment",
              "Participated in AEM-to-Drupal migration activities",
              "Applied experience from enterprise Drupal development and support",
              "Worked alongside other technical team members",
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

      {/* Platform Comparison */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              CMS Transition
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
              From AEM to Drupal.
            </h2>

            <p className="mt-6 leading-8 text-zinc-600">
              The migration represented a transition between enterprise CMS
              technologies, adding to my experience working across different
              content management platforms.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-3xl border border-zinc-200 p-8">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
                Source Platform
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                AEM
              </h3>

              <p className="mt-3 text-zinc-600">
                Adobe Experience Manager
              </p>
            </div>

            <div className="text-center text-2xl text-zinc-400">
              →
            </div>

            <div className="rounded-3xl border border-zinc-200 p-8">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
                Target Platform
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                Drupal
              </h3>

              <p className="mt-3 text-zinc-600">
                Enterprise Drupal environment
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-zinc-400">
            Simplified representation of the CMS transition. Specific
            migration architecture and implementation details are omitted due
            to project confidentiality and because they are not documented in
            my public portfolio materials.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                Relevant Experience
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                Experience that supported the transition.
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-3">
              {[
                "AEM",
                "Drupal",
                "CMS Migration",
                "Enterprise CMS",
                "PHP",
                "SQL",
                "AWS",
                "Jenkins",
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
            Working across CMS platforms makes it easier to understand that
            successful migrations involve more than moving content—they also
            require adapting development and operational practices to the
            target platform.
          </blockquote>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/case-studies/drupal"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            ← Previous: Drupal
          </a>

          <a
            href="/case-studies"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            All Case Studies
          </a>

          <a
            href="/case-studies/wordpress"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-500"
          >
            Next: WordPress →
          </a>
        </div>
      </section>
    </main>
  );
}
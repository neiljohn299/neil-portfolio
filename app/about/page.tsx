export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            About Me
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            CMS, digital experience, and full-stack development.
          </h1>

          <p className="mt-8 text-xl leading-9 text-zinc-600">
            I'm Neil John Gonzales, a CMS and Full-Stack Web Developer with
            professional experience working with enterprise digital
            experience platforms and web technologies.
          </p>
        </div>
      </section>

      <section className="border-t border-zinc-200">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              My Background
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
              From CMS operations to engineering leadership.
            </h2>
          </div>

          <div className="space-y-6 leading-8 text-zinc-600">
            <p>
              My career started with enterprise digital content and CMS
              operations, where I worked with platforms such as Sitecore and
              Drupal across international projects.
            </p>

            <p>
              I later expanded into software development, working with Drupal,
              WordPress, PHP, ReactJS, SQL, AWS, Jenkins, and other technologies
              used to build and support enterprise web applications.
            </p>

            <p>
              Most recently, I moved into engineering leadership, managing
              development teams, coordinating multiple projects, improving
              engineering workflows, and working with both technical and
              business stakeholders.
            </p>

            <p>
              This combination gives me a perspective that spans both
              implementation and delivery — from CMS and application
              development to team coordination and engineering operations.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              What I Do
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
              Where I bring the most value.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 p-8">
              <h3 className="text-xl font-semibold text-zinc-950">
                Enterprise CMS
              </h3>

              <p className="mt-4 leading-7 text-zinc-600">
                Experience supporting and delivering enterprise digital
                experiences across Sitecore, Drupal, WordPress, and AEM
                environments.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 p-8">
              <h3 className="text-xl font-semibold text-zinc-950">
                Web Development
              </h3>

              <p className="mt-4 leading-7 text-zinc-600">
                Full-stack experience across PHP, Laravel, JavaScript,
                ReactJS, Next.js, SQL, APIs, and modern web development
                workflows.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 p-8">
              <h3 className="text-xl font-semibold text-zinc-950">
                Engineering Delivery
              </h3>

              <p className="mt-4 leading-7 text-zinc-600">
                Experience coordinating development teams, projects, Agile
                workflows, documentation, tooling, and technical operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="rounded-3xl bg-zinc-950 px-8 py-12 text-white md:px-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
              Professional Focus
            </p>

            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
              Building reliable digital experiences while understanding the
              people, processes, and technology behind them.
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-zinc-300">
              I'm particularly interested in roles involving enterprise CMS,
              digital experience platforms, web development, and technical
              delivery.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
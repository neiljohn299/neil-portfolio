import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Neil John Gonzales, a CMS and Full-Stack Web Developer with experience across enterprise CMS platforms, digital experience, web development, and engineering delivery.",
  keywords: [
    "Neil John Gonzales",
    "CMS Developer",
    "Full-Stack Web Developer",
    "Drupal Developer",
    "Sitecore Developer",
    "Digital Experience Specialist",
    "Enterprise CMS",
    "Web Developer Philippines",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Neil John Gonzales",
    description:
      "CMS and Full-Stack Web Developer with experience across enterprise CMS, digital experience, web development, and engineering delivery.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Neil John Gonzales",
    description:
      "CMS and Full-Stack Web Developer specializing in enterprise CMS, digital experience, and web development.",
  },
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            About Me
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            CMS, digital experience, and full-stack development.
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-xl sm:leading-9">
            I&apos;m Neil John Gonzales, a CMS and Full-Stack Web Developer with
            professional experience working with enterprise digital
            experience platforms and web technologies.
          </p>
        </div>
      </section>

      {/* Background */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              My Background
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4">
              From CMS operations to engineering leadership.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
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

      {/* What I Do */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              What I Do
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Where I bring the most value.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                Enterprise CMS
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-base">
                Experience supporting and delivering enterprise digital
                experiences across Sitecore, Drupal, WordPress, and AEM
                environments.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                Web Development
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-base">
                Full-stack experience across PHP, Laravel, JavaScript,
                ReactJS, Next.js, SQL, APIs, and modern web development
                workflows.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                Engineering Delivery
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-base">
                Experience coordinating development teams, projects, Agile
                workflows, documentation, tooling, and technical operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Focus */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-100 px-6 py-10 text-zinc-950 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-white sm:px-8 sm:py-12 md:px-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Professional Focus
            </p>

            <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:mt-4 md:text-4xl">
              Building reliable digital experiences while understanding the
              people, processes, and technology behind them.
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-8">
              I&apos;m particularly interested in roles involving enterprise
              CMS, digital experience platforms, web development, and
              technical delivery.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
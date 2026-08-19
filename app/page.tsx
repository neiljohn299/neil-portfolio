import CMSExperience from "@/components/CMSExperience";
import FeaturedCaseStudies from "@/components/FeaturedCaseStudies";
import ExperienceTimeline from "@/components/ExperienceTimeline";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="mx-auto flex min-h-[75vh] max-w-6xl items-center px-5 py-16 sm:px-6 sm:py-20">
        <div className="w-full max-w-4xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:mb-5 sm:text-sm">
            Senior CMS Developer
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-7xl">
            Building digital experiences across enterprise CMS platforms.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-lg sm:leading-8">
            I'm Neil John Gonzales, a CMS and Full-Stack Web Developer with
            experience across Sitecore, Drupal, WordPress, AEM, React,
            Next.js, PHP, cloud platforms, and enterprise digital operations.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="/case-studies"
              className="w-full rounded-full bg-zinc-950 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto"
            >
              View Case Studies
            </a>

            <a
              href="/about"
              className="w-full rounded-full border border-zinc-300 px-6 py-3 text-center text-sm font-medium text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white sm:w-auto"
            >
              About Me
            </a>
          </div>
        </div>
      </section>

      <CMSExperience />

      <FeaturedCaseStudies />

      <ExperienceTimeline />
    </main>
  );
}
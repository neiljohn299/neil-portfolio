import CMSExperience from "@/components/CMSExperience";
import FeaturedCaseStudies from "@/components/FeaturedCaseStudies";
import ExperienceTimeline from "@/components/ExperienceTimeline";


export default function Home() {
  return (
    <main>
      <section className="mx-auto flex min-h-[80vh] max-w-6xl items-center px-6 py-20">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Senior CMS Developer
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-zinc-950 md:text-7xl">
            Building digital experiences across enterprise CMS platforms.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            I'm Neil John Gonzales, a CMS and Full-Stack Web Developer with
            experience across Sitecore, Drupal, WordPress, AEM, React,
            Next.js, PHP, cloud platforms, and enterprise digital operations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/case-studies"
              className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              View Case Studies
            </a>

            <a
              href="/about"
              className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-950"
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
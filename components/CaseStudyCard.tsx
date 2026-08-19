import Link from "next/link";

type CaseStudyCardProps = {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  href: string;
};

export default function CaseStudyCard({
  number,
  title,
  description,
  technologies,
  href,
}: CaseStudyCardProps) {
  return (
    <article className="group border-t border-zinc-200 py-8 dark:border-zinc-800 sm:py-10">
      <div className="grid gap-5 md:grid-cols-[100px_1fr_auto] md:items-start md:gap-6">
        <span className="text-xs font-medium tracking-wide text-zinc-400 dark:text-zinc-500 sm:text-sm">
          {number}
        </span>

        <div>
          <h2 className="text-xl font-semibold leading-tight tracking-tight text-zinc-950 transition group-hover:text-zinc-600 dark:text-white dark:group-hover:text-zinc-300 sm:text-2xl">
            {title}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-base">
            {description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <Link
          href={href}
          className="w-fit text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
        >
          View Case Study →
        </Link>
      </div>
    </article>
  );
}
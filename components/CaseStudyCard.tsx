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
    <article className="group border-t border-zinc-200 py-8">
      <div className="grid gap-6 md:grid-cols-[100px_1fr_auto] md:items-start">
        <span className="text-sm font-medium text-zinc-400">
          {number}
        </span>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 transition group-hover:text-zinc-600">
            {title}
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-zinc-600">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <Link
          href={href}
          className="text-sm font-medium text-zinc-950 underline underline-offset-4 transition hover:text-zinc-500"
        >
          View Case Study →
        </Link>
      </div>
    </article>
  );
}
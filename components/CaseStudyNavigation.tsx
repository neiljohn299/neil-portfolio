type CaseStudyNavigationProps = {
  previous?: {
    label: string;
    href: string;
  };
  next?: {
    label: string;
    href: string;
  };
};

export default function CaseStudyNavigation({
  previous,
  next,
}: CaseStudyNavigationProps) {
  return (
    <section className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12">
        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:justify-between md:gap-6">
          {previous ? (
            <a
              href={previous.href}
              className="flex-1 text-left text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
            >
              ← Previous: {previous.label}
            </a>
          ) : (
            <div className="flex-1" />
          )}

          <a
            href="/case-studies"
            className="shrink-0 text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
          >
            All Case Studies
          </a>

          {next ? (
            <a
              href={next.href}
              className="flex-1 text-right text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
            >
              Next: {next.label} →
            </a>
          ) : (
            <div className="flex-1" />
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="space-y-3 md:hidden">
          {previous && (
            <a
              href={previous.href}
              className="block rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
            >
              <span className="block text-xs font-medium uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500">
                Previous
              </span>

              <span className="mt-2 block text-base font-semibold text-zinc-950 dark:text-white">
                ← {previous.label}
              </span>
            </a>
          )}

          {next && (
            <a
              href={next.href}
              className="block rounded-2xl border border-zinc-200 bg-white p-5 text-right transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
            >
              <span className="block text-xs font-medium uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500">
                Next
              </span>

              <span className="mt-2 block text-base font-semibold text-zinc-950 dark:text-white">
                {next.label} →
              </span>
            </a>
          )}

          <a
            href="/case-studies"
            className="block pt-3 text-center text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
          >
            All Case Studies
          </a>
        </div>
      </div>
    </section>
  );
}
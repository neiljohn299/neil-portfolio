export default function ContactPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Get in Touch
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            Let&apos;s talk about what comes next.
          </h1>

          <p className="mt-6 text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-lg sm:leading-8">
            If you&apos;re looking for someone with experience across
            enterprise CMS, digital experience, web development, or
            engineering delivery, I&apos;d be happy to connect.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="/Neil John Gonzales - CV.pdf"
              download
              className="w-full rounded-full bg-zinc-950 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto"
            >
              Download CV
            </a>

            <a
              href="https://www.linkedin.com/in/neiljohngonzales29"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border border-zinc-300 px-6 py-3 text-center text-sm font-medium text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white sm:w-auto"
            >
              LinkedIn →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
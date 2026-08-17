export default function ContactPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Contact
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            Let&apos;s work together.
          </h1>

          <p className="mt-8 text-lg leading-8 text-zinc-600">
            Interested in my experience across enterprise CMS, web
            development, digital experience, and engineering delivery?
            Download my CV or connect with me on LinkedIn.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/Neil John Gonzales - CV.pdf"
              download
              className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Download CV
            </a>

            <a
              href="https://www.linkedin.com/in/neiljohngonzales29"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-950"
            >
              LinkedIn →
            </a>
          </div>

          <div className="mt-16 border-t border-zinc-200 pt-8">
            <p className="text-sm text-zinc-500">
              Based in Manila, Philippines.
            </p>

            <p className="mt-2 text-sm text-zinc-400">
              Available for opportunities in CMS, digital experience,
              web development, and related engineering roles.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
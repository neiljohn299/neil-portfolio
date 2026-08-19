import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Neil John Gonzales about senior CMS, digital experience, web development, and engineering leadership opportunities.",
  keywords: [
    "Neil John Gonzales",
    "Contact Neil John Gonzales",
    "Senior CMS Developer",
    "Drupal Developer",
    "Sitecore Developer",
    "Digital Experience Specialist",
    "Web Developer",
    "Full-Stack Developer",
    "Engineering Manager",
    "Development Manager",
    "Engineering Leadership",
    "CMS Developer Philippines",
    "Web Developer Philippines",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Neil John Gonzales",
    description:
      "Connect with Neil John Gonzales about CMS, digital experience, web development, and engineering leadership opportunities.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Neil John Gonzales",
    description:
      "Connect with Neil John Gonzales about CMS, digital experience, web development, and engineering leadership opportunities.",
  },
};

const contactOptions = [
  {
    label: "Primary Focus",
    value: "CMS & Digital Experience",
    description:
      "Enterprise CMS development, digital experience, and web platform delivery.",
  },
  {
    label: "Technical Focus",
    value: "Web Development",
    description:
      "Drupal, WordPress, React, Next.js, PHP, APIs, cloud, and CI/CD.",
  },
  {
    label: "Leadership Focus",
    value: "Engineering Leadership",
    description:
      "Team leadership, project delivery, process improvement, and engineering operations.",
  },
];

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Get in Touch
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            Let&apos;s talk about what comes next.
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-lg sm:leading-8">
            I&apos;m open to opportunities where I can contribute through
            enterprise CMS development, digital experience delivery, web
            development, or engineering leadership.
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

      {/* Professional Focus */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Professional Focus
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl">
              Where I can contribute.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              My background combines hands-on technical experience with
              enterprise delivery and engineering leadership, allowing me to
              contribute across both technical and delivery-focused roles.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
            {contactOptions.map((option) => (
              <article
                key={option.label}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8"
              >
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500">
                  {option.label}
                </p>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {option.value}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                  {option.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Connect */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
                Why Connect
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl">
                A combination of technical depth and delivery experience.
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              <p>
                I bring 9+ years of experience across enterprise CMS platforms,
                web development, cloud environments, digital operations, and
                engineering management.
              </p>

              <p>
                My experience ranges from hands-on Drupal and web development
                to CMS migration, production support, CI/CD, cloud operations,
                team management, and project delivery.
              </p>

              <p>
                I&apos;m particularly interested in opportunities where
                technical expertise, collaboration, and reliable delivery are
                equally important.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
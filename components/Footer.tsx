import Link from "next/link";

type FooterProps = {
  showCTA?: boolean;
};

const links = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function Footer({ showCTA = true }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        {/* Final CTA */}
        {showCTA && (
          <div className="border-b border-zinc-200 pb-12 dark:border-zinc-800 sm:pb-16">
            <div className="max-w-3xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
                Let's Connect
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
                Have a project, opportunity, or role in mind?
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-lg sm:leading-8">
                I'm open to opportunities involving CMS development, digital
                experience, full-stack web development, and engineering
                leadership.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <Link
                  href="/contact"
                  className="w-full rounded-full bg-zinc-950 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto"
                >
                  Get in Touch
                </Link>

                <Link
                  href="/case-studies"
                  className="w-full rounded-full border border-zinc-300 px-6 py-3 text-center text-sm font-medium text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white sm:w-auto"
                >
                  View My Work
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div
          className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${
            showCTA ? "pt-10" : ""
          }`}
        >
          <div>
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white"
            >
              Neil John Gonzales
            </Link>

            <p className="mt-3 max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              Senior CMS Developer · Digital Experience Specialist
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-zinc-500 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-zinc-200 pt-6 text-sm text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
          © {new Date().getFullYear()} Neil John Gonzales. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
import Link from "next/link";

const links = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-zinc-950"
            >
              Neil John Gonzales
            </Link>

            <p className="mt-3 max-w-md text-sm leading-6 text-zinc-500">
              Senior CMS Developer · Digital Experience Specialist
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-zinc-500 transition hover:text-zinc-950"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-200 pt-6 text-sm text-zinc-400">
          © {new Date().getFullYear()} Neil John Gonzales. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
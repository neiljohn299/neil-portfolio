import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-col px-6 py-5 md:flex-row md:items-center md:justify-between">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-zinc-950"
        >
          Neil John Gonzales
        </Link>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm md:mt-0">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-zinc-600 transition hover:text-zinc-950"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </header>
  );
}
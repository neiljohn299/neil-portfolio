import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center">
      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            404 · Page Not Found
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            This page doesn&apos;t exist.
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-600">
            The page you&apos;re looking for may have moved or the URL may be
            incorrect.
          </p>

          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
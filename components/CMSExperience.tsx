const cmsPlatforms = [
  {
    name: "Sitecore",
    description: "Enterprise CMS operations, implementation support, QA, troubleshooting, and multi-region delivery.",
  },
  {
    name: "Drupal",
    description: "Enterprise development, production support, migrations, CI/CD, AWS, and full-stack integration.",
  },
  {
    name: "WordPress",
    description: "Enterprise website support, upgrades, PHP, SQL, and production environments.",
  },
  {
    name: "AEM",
    description: "Experience participating in enterprise AEM-to-Drupal migration activities.",
  },
];

export default function CMSExperience() {
  return (
    <section className="border-t border-zinc-200 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            CMS Experience
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl">
            Enterprise CMS experience across multiple platforms.
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-600">
            My experience spans enterprise content management, digital
            experience delivery, production support, CMS migration, and
            development across multiple platforms.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {cmsPlatforms.map((platform) => (
            <div
              key={platform.name}
              className="rounded-2xl border border-zinc-200 p-8 transition hover:border-zinc-400"
            >
              <h3 className="text-2xl font-semibold tracking-tight">
                {platform.name}
              </h3>

              <p className="mt-4 leading-7 text-zinc-600">
                {platform.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
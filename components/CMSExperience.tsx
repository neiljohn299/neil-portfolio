const cmsPlatforms = [
  {
    name: "Sitecore",
    description:
      "Enterprise CMS operations, implementation support, QA, troubleshooting, content management, and multi-region digital delivery.",
  },
  {
    name: "Drupal",
    description:
      "Enterprise Drupal development, production support, CMS migrations, CI/CD, AWS environments, PHP, and full-stack integration.",
  },
  {
    name: "WordPress",
    description:
      "Enterprise website development and support, platform upgrades, PHP, SQL, troubleshooting, and production environment management.",
  },
  {
    name: "AEM",
    description:
      "Enterprise Adobe Experience Manager exposure through AEM-to-Drupal migration activities, supporting cross-platform CMS transition and delivery.",
  },
];

export default function CMSExperience() {
  return (
    <section className="border-t border-zinc-200 py-20 dark:border-zinc-800 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Enterprise CMS Expertise
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
            Building and supporting digital experiences across enterprise CMS
            platforms.
          </h2>

          <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-lg sm:leading-8">
            My CMS experience combines hands-on development, production
            support, platform operations, migrations, and digital experience
            delivery across enterprise environments.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
          {cmsPlatforms.map((platform) => (
            <div
              key={platform.name}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                  {platform.name}
                </h3>

                <span
                  aria-hidden="true"
                  className="text-zinc-300 transition group-hover:text-zinc-500 dark:text-zinc-700 dark:group-hover:text-zinc-500"
                >
                  →
                </span>
              </div>

              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-base">
                {platform.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
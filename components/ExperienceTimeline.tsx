const experiences = [
  {
    period: "2024 — 2026",
    role: "Development Manager",
    company: "YouCode Technologies Corporation",
    location: "Makati City",
    description:
      "Led software development teams and coordinated delivery across multiple active projects while improving engineering processes, tooling, documentation, and team operations.",
    highlights: [
      "Led 15 developers and 14 interns",
      "Oversaw 5 active projects",
      "Implemented Agile workflows and KPI reporting",
      "Standardized Jira, Confluence, Git, GitHub, Jenkins, AWS, and Azure workflows",
      "Handled technical screening, onboarding, and team coordination",
      "Worked with clients, finance, operations, and external partners",
    ],
    technologies: [
      "Leadership",
      "Agile",
      "Jira",
      "Git",
      "Jenkins",
      "AWS",
      "Azure",
    ],
  },
  {
    period: "2022 — 2024",
    role: "Software Developer — Drupal",
    company: "Yondu, Inc.",
    location: "BGC",
    description:
      "Worked on enterprise Drupal and WordPress environments with responsibilities spanning development, production support, CI/CD, cloud infrastructure, SQL, and CMS migration.",
    highlights: [
      "Developed and supported enterprise Drupal applications",
      "Worked with WordPress and PHP upgrades",
      "Supported Jenkins CI/CD workflows",
      "Worked with AWS EC2, Auto Scaling Groups, and health checks",
      "Contributed to ReactJS codebases",
      "Participated in AEM-to-Drupal migration activities",
    ],
    technologies: [
      "Drupal",
      "WordPress",
      "PHP",
      "ReactJS",
      "AWS",
      "Jenkins",
      "SQL",
    ],
  },
  {
    period: "2017 — 2022",
    role: "Senior Digital Specialist",
    company: "Datawords Philippines",
    location: "Makati City",
    description:
      "Supported enterprise Sitecore and Drupal projects across multiple international regions, focusing on CMS operations, implementation support, troubleshooting, QA, localization, documentation, and delivery coordination.",
    highlights: [
      "Supported enterprise Sitecore and Drupal projects",
      "Worked across APAC, EMEA, LATAM, and Russian regions",
      "Provided APAC Sitecore lead support",
      "Handled CMS implementation and troubleshooting",
      "Supported QA and linguistic reviews",
      "Created operational and knowledge-transfer documentation",
      "Supported estimates, planning, schedules, onboarding, and training",
    ],
    technologies: [
      "Sitecore",
      "Drupal",
      "CMS",
      "QA",
      "Localization",
      "Confluence",
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <section className="border-t border-zinc-200 py-20 dark:border-zinc-800 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Experience
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
            A career built around digital experience and engineering.
          </h2>

          <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-lg sm:leading-8">
            My professional experience spans enterprise CMS platforms,
            full-stack development, cloud environments, and engineering
            leadership.
          </p>
        </div>

        <div className="mt-12 sm:mt-16">
          {experiences.map((experience, index) => (
            <article
              key={experience.company}
              className={`grid gap-5 py-10 sm:gap-8 sm:py-12 md:grid-cols-[180px_1fr] ${
                index !== experiences.length - 1
                  ? "border-b border-zinc-200 dark:border-zinc-800"
                  : ""
              }`}
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400 sm:text-sm">
                  {experience.period}
                </p>
              </div>

              <div>
                <div className="flex flex-col justify-between gap-2 md:flex-row md:gap-6">
                  <div>
                    <h3 className="text-xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 sm:text-base">
                      {experience.company}
                    </p>
                  </div>

                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {experience.location}
                  </p>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base">
                  {experience.description}
                </p>

                <ul className="mt-5 grid gap-3 sm:mt-6 md:grid-cols-2">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
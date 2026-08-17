const skillGroups = [
  {
    title: "CMS & Digital Experience",
    description:
      "Enterprise content management and digital experience platforms.",
    skills: [
      "Drupal",
      "Sitecore",
      "WordPress",
      "AEM",
      "CMS Implementation",
      "CMS Migration",
      "Production Support",
      "Content Operations",
    ],
  },
  {
    title: "Frontend Development",
    description:
      "Modern frontend technologies used for enterprise web applications.",
    skills: [
      "JavaScript",
      "ReactJS",
      "Next.js",
      "HTML5",
      "CSS",
      "REST APIs",
    ],
  },
  {
    title: "Backend Development",
    description:
      "Server-side development and database technologies.",
    skills: [
      "PHP",
      "Laravel",
      "SQL",
      "MySQL",
      "REST APIs",
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Tools and platforms used for deployment, infrastructure, and development workflows.",
    skills: [
      "AWS",
      "Azure",
      "Docker",
      "Jenkins",
      "Git",
      "GitHub",
      "Linux",
      "CI/CD",
    ],
  },
  {
    title: "Delivery & Collaboration",
    description:
      "Tools and practices used to manage projects and collaborate with teams.",
    skills: [
      "Agile",
      "Jira",
      "Confluence",
      "Technical Documentation",
      "Project Coordination",
      "QA",
      "Troubleshooting",
    ],
  },
  {
    title: "Leadership",
    description:
      "Engineering leadership and team management experience.",
    skills: [
      "Team Leadership",
      "Developer Management",
      "Technical Screening",
      "Onboarding",
      "Performance Management",
      "Client Communication",
      "Process Improvement",
    ],
  },
];

export default function SkillsPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Skills & Technologies
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            A technical toolkit built around enterprise web development.
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-zinc-600">
            My technical experience combines enterprise CMS platforms,
            full-stack development, cloud infrastructure, DevOps workflows,
            and engineering delivery.
          </p>
        </div>
      </section>

      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-zinc-200 p-8 transition hover:border-zinc-400"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                  {group.title}
                </h2>

                <p className="mt-3 leading-7 text-zinc-600">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                How I Work
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
                Technology is only part of the solution.
              </h2>
            </div>

            <div className="space-y-5 leading-8 text-zinc-600">
              <p>
                My experience has involved not only writing and maintaining
                software, but also troubleshooting production issues,
                documenting processes, coordinating teams, and working with
                stakeholders.
              </p>

              <p>
                I approach technical work with a focus on maintainability,
                clear communication, reliable delivery, and practical
                solutions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
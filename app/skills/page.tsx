import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills & Technologies",
  description:
    "Explore Neil John Gonzales' technical skills across enterprise CMS, Drupal, Sitecore, WordPress, React, Next.js, PHP, cloud, DevOps, and engineering leadership.",
  keywords: [
    "Neil John Gonzales",
    "CMS Developer Skills",
    "Drupal Developer",
    "Drupal",
    "Sitecore",
    "WordPress",
    "AEM",
    "ReactJS",
    "Next.js",
    "PHP",
    "Laravel",
    "JavaScript",
    "AWS",
    "Azure",
    "Jenkins",
    "CI/CD",
    "Engineering Leadership",
    "Full-Stack Web Development",
  ],
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: "Skills & Technologies | Neil John Gonzales",
    description:
      "Technical skills across enterprise CMS, web development, cloud, DevOps, digital experience, and engineering leadership.",
    url: "/skills",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills & Technologies | Neil John Gonzales",
    description:
      "Explore technical skills across CMS, web development, cloud, DevOps, and engineering leadership.",
  },
};

const skillGroups = [
  {
    title: "CMS & Digital Experience",
    description:
      "Enterprise CMS platforms and digital experience delivery developed through years of implementation, production support, migration, QA, and content operations.",
    level: "Core Strength",
    skills: [
      "Drupal",
      "Sitecore",
      "WordPress",
      "AEM",
      "CMS Implementation",
      "CMS Migration",
      "Production Support",
      "Content Operations",
      "Content Management",
      "Digital Experience",
    ],
  },
  {
    title: "Web Development",
    description:
      "Hands-on development experience across frontend, backend, APIs, and enterprise web applications.",
    level: "Core Strength",
    skills: [
      "PHP",
      "JavaScript",
      "ReactJS",
      "Next.js",
      "Laravel",
      "HTML5",
      "CSS",
      "SQL",
      "MySQL",
      "REST APIs",
    ],
  },
  {
    title: "Cloud, DevOps & Infrastructure",
    description:
      "Experience supporting development and production environments through cloud platforms, CI/CD, source control, and infrastructure operations.",
    level: "Professional Experience",
    skills: [
      "AWS",
      "Azure",
      "Jenkins",
      "Git",
      "GitHub",
      "CI/CD",
      "Docker",
      "Linux",
      "EC2",
      "Auto Scaling",
      "Deployment Support",
      "Infrastructure Coordination",
    ],
  },
  {
    title: "Engineering Delivery",
    description:
      "Practices and tools used to coordinate development work, maintain quality, document systems, and support reliable project delivery.",
    level: "Professional Experience",
    skills: [
      "Agile",
      "Jira",
      "Confluence",
      "Technical Documentation",
      "Project Coordination",
      "QA",
      "Troubleshooting",
      "Production Support",
      "Process Improvement",
      "Knowledge Transfer",
    ],
  },
  {
    title: "Engineering Leadership",
    description:
      "Leadership experience developed through managing engineering teams, coordinating projects, supporting hiring, and improving team operations.",
    level: "Leadership Experience",
    skills: [
      "Team Leadership",
      "Developer Management",
      "Technical Screening",
      "Technical Interviews",
      "Onboarding",
      "Offboarding",
      "Performance Management",
      "KPI Reporting",
      "Stakeholder Management",
      "Client Communication",
      "Process Improvement",
    ],
  },
  {
    title: "Supporting Technologies",
    description:
      "Additional technologies and technical practices used throughout enterprise development and production environments.",
    level: "Additional Experience",
    skills: [
      "ReactJS",
      "Android Development",
      "PHP Upgrades",
      "WordPress Upgrades",
      "Amazon Linux 2",
      "SSH",
      "MobaXterm",
      "FileZilla",
      "SQL Optimization",
      "Server Operations",
    ],
  },
];

const coreStrengths = [
  "Enterprise CMS Development",
  "Drupal Development",
  "Digital Experience",
  "Full-Stack Web Development",
  "CMS Migration",
  "Engineering Leadership",
];

export default function SkillsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Skills & Technologies
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            A technical toolkit built around enterprise digital experiences.
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-lg sm:leading-8">
            My experience combines enterprise CMS development, full-stack web
            development, cloud and DevOps practices, digital operations, and
            engineering leadership.
          </p>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Core Strengths
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-3xl">
              Where I bring the most experience.
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
            {coreStrengths.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Groups */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Technical Capabilities
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl">
              Skills developed through real project experience.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              These capabilities reflect technologies, platforms, and
              practices I have worked with throughout enterprise CMS,
              development, production, and engineering environments.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="group rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                    {group.title}
                  </h3>

                  <span className="w-fit shrink-0 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                    {group.level}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 sm:text-sm"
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

      {/* How I Work */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-start md:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
                How I Work
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl">
                Technology is only part of the solution.
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              <p>
                My experience has involved more than writing and maintaining
                software. I have also worked on production troubleshooting,
                CMS operations, documentation, quality assurance, cloud
                environments, team coordination, and engineering delivery.
              </p>

              <p>
                I approach technical work with a focus on maintainability,
                reliable delivery, clear communication, and practical
                solutions that work within real business and project
                constraints.
              </p>

              <p>
                As my career progressed into engineering leadership, I also
                became responsible for helping teams work more effectively
                through structured processes, documentation, collaboration
                tools, and clear expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Professional Focus
            </p>

            <blockquote className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-6 sm:text-3xl md:text-4xl">
              Building reliable digital experiences while connecting
              technology, delivery, and people.
            </blockquote>

            <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              My background allows me to contribute as a hands-on developer,
              CMS specialist, digital experience professional, or engineering
              leader depending on the needs of the organization and project.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
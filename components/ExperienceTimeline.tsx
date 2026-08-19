const experiences = [
  {
    period: "Jul 2024 — Jun 2026",
    role: "Development Manager",
    company: "YouCode Technologies Corporation",
    location: "Makati City, Philippines",
    description:
      "Led engineering teams and coordinated delivery across multiple active projects, combining people management, technical coordination, stakeholder communication, and engineering process improvement.",
    highlights: [
      "Led a team of 15 developers and 14 interns, managing day-to-day engineering activities, priorities, and team coordination to maintain consistent delivery across multiple projects.",
      "Oversaw 5 active projects, coordinating development priorities, resources, stakeholders, and delivery activities to keep engineering work aligned with project requirements.",
      "Implemented Agile workflows, daily stand-ups, KPI assessments, and end-of-day reporting to establish clearer visibility into team performance, progress, and delivery status.",
      "Standardized engineering collaboration around Jira, Confluence, Git, GitHub, and Jenkins, creating more consistent workflows for project tracking, documentation, source control, and delivery.",
      "Coordinated technical screening and interviews for development candidates, helping evaluate technical capability and team fit before onboarding.",
      "Structured onboarding and offboarding activities for developers and interns, improving the consistency of team transitions and knowledge transfer.",
      "Developed an Internship Handbook and supporting processes to provide interns with clearer expectations, workflows, and development guidance.",
      "Coordinated with clients, finance, operations, and external partners to resolve project and team requirements, keeping engineering activities aligned with broader business operations.",
      "Supported infrastructure and deployment planning involving AWS, Azure, and on-premises environments, connecting development requirements with operational needs.",
      "Improved engineering workflows and operational processes by identifying coordination gaps and introducing more structured approaches to communication, documentation, and delivery.",
    ],
    technologies: [
      "Engineering Leadership",
      "Agile",
      "Jira",
      "Confluence",
      "Git",
      "GitHub",
      "Jenkins",
      "AWS",
      "Azure",
    ],
  },
  {
    period: "Sep 2022 — Apr 2024",
    role: "Software Developer — Drupal",
    company: "Yondu, Inc.",
    location: "Bonifacio Global City, Philippines",
    description:
      "Developed and supported enterprise Drupal and WordPress applications while working across CI/CD, AWS infrastructure, SQL, PHP, production operations, and CMS migration activities.",
    highlights: [
      "Developed and maintained enterprise Drupal applications and websites, supporting application functionality, maintenance, and production requirements across client environments.",
      "Managed deployment processes through Jenkins CI/CD pipelines, coordinating code delivery and production updates to support reliable application releases.",
      "Monitored AWS infrastructure including EC2 instances, Auto Scaling Groups, and health checks, helping maintain application availability and operational stability.",
      "Performed WordPress core, plugin, and PHP upgrades within Amazon Linux 2 environments, keeping enterprise websites aligned with required platform and software versions.",
      "Optimized SQL queries for backend operations, reporting, and system enhancements, improving the efficiency and reliability of data-related tasks.",
      "Contributed to Android application development using existing ReactJS codebases, extending experience beyond traditional CMS development into application development.",
      "Supported AEM-to-Drupal migration activities from the Drupal side, contributing to Drupal development, content mapping, QA collaboration, coordination, and documentation during the CMS transition.",
      "Collaborated closely with QA teams during development and release activities, helping identify and resolve issues before production delivery.",
      "Created technical documentation and knowledge-transfer materials for upgrades and maintenance procedures, making recurring technical activities easier to understand and support.",
      "Managed secure server access and file transfers using SSH, MobaXterm, and FileZilla, supporting production maintenance and operational tasks.",
    ],
    technologies: [
      "Drupal",
      "WordPress",
      "PHP",
      "ReactJS",
      "SQL",
      "AWS",
      "Jenkins",
      "Amazon Linux 2",
      "SSH",
    ],
  },
  {
    period: "Sep 2017 — Jul 2022",
    role: "Senior Digital Specialist",
    company: "Datawords Philippines",
    location: "Makati City, Philippines",
    description:
      "Supported enterprise Sitecore and Drupal projects across international markets, combining CMS operations, implementation support, QA, troubleshooting, localization, documentation, planning, and team enablement.",
    highlights: [
      "Supported enterprise Sitecore and Drupal projects across APAC, EMEA, LATAM, and Russian regions, helping maintain consistent CMS delivery across international markets.",
      "Led Sitecore support activities for the APAC region, coordinating technical issues, CMS implementation support, quality requirements, and delivery activities.",
      "Assisted team members with CMS implementation, troubleshooting, and technical issue resolution, helping resolve platform and delivery challenges efficiently.",
      "Managed production quality activities for enterprise CMS deliverables, ensuring projects met required quality standards and delivery deadlines.",
      "Conducted QA and linguistic reviews for Sitecore deliverables, identifying content and implementation issues before delivery to counterparts and stakeholders.",
      "Managed multilingual newsletter localization projects across 13 languages, coordinating localization activities and quality checks across multiple language requirements.",
      "Prepared project estimates, task plans, and production schedules, helping teams establish clearer delivery expectations and workload requirements.",
      "Created operational guidelines, workflow procedures, Confluence documentation, and onboarding manuals, improving knowledge sharing and process consistency across projects.",
      "Facilitated onboarding sessions and technical training for newly hired employees, helping new team members understand project workflows, CMS processes, and delivery expectations.",
      "Coordinated with international teams and stakeholders across multiple regions, helping maintain consistent communication and quality standards throughout project delivery.",
    ],
    technologies: [
      "Sitecore",
      "Drupal",
      "CMS",
      "QA",
      "Localization",
      "Confluence",
      "Project Coordination",
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <section className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Professional Experience
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
            From digital operations to engineering leadership.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-lg sm:leading-8">
            9+ years of experience across enterprise CMS platforms, web
            development, cloud environments, digital operations, and
            engineering management.
          </p>
        </div>

        {/* Career Progression */}
        <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
          {[
            {
              number: "01",
              role: "Senior Digital Specialist",
              focus: "CMS & Digital Operations",
            },
            {
              number: "02",
              role: "Software Developer — Drupal",
              focus: "Development & Cloud",
            },
            {
              number: "03",
              role: "Development Manager",
              focus: "Engineering Leadership",
            },
          ].map((stage) => (
            <div
              key={stage.number}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-7"
            >
              <span className="text-xs font-medium tracking-[0.15em] text-zinc-400 dark:text-zinc-500">
                {stage.number}
              </span>

              <h2 className="mt-4 text-lg font-semibold leading-6 text-zinc-950 dark:text-white">
                {stage.role}
              </h2>

              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                {stage.focus}
              </p>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="mt-12 sm:mt-16">
          {experiences.map((experience, index) => (
            <article
              key={experience.company}
              className={`grid gap-6 py-10 sm:gap-8 sm:py-12 md:grid-cols-[180px_1fr] ${
                index !== experiences.length - 1
                  ? "border-b border-zinc-200 dark:border-zinc-800"
                  : ""
              }`}
            >
              {/* Date */}
              <div>
                <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400 sm:text-sm">
                  {experience.period}
                </p>
              </div>

              {/* Content */}
              <div>
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-6">
                  <div>
                    <h2 className="text-xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                      {experience.role}
                    </h2>

                    <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 sm:text-base">
                      {experience.company}
                    </p>
                  </div>

                  <p className="text-sm text-zinc-500 dark:text-zinc-400 md:text-right">
                    {experience.location}
                  </p>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-8">
                  {experience.description}
                </p>

                {/* Highlights */}
                <div className="mt-7">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500">
                    Key Contributions
                  </p>

                  <ul className="mt-4 grid gap-3 md:grid-cols-2">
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
                </div>

                {/* Technologies */}
                <div className="mt-7">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500">
                    Technologies & Focus
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Career Summary */}
        <div className="mt-16 border-t border-zinc-200 pt-12 dark:border-zinc-800 sm:mt-20 sm:pt-16">
          <div className="max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Career Summary
            </p>

            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-3xl">
              A progression from CMS delivery to technical leadership.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              My career has progressed from hands-on digital operations and CMS
              delivery into enterprise web development and ultimately
              engineering management. Across these roles, the common thread
              has been delivering reliable digital experiences while improving
              the processes, technology, and teams behind them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
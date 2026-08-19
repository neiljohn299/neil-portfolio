import type { Metadata } from "next";
import CaseStudyNavigation from "@/components/CaseStudyNavigation";

export const metadata: Metadata = {
  title: "Enterprise Drupal Web Development & Production Support",
  description:
    "Case study of Neil John Gonzales' Drupal development experience across enterprise web applications, Jenkins CI/CD, AWS infrastructure, WordPress, SQL, production support, and CMS migration activities.",
  keywords: [
    "Drupal Developer",
    "Drupal Development",
    "Enterprise Drupal",
    "Drupal CMS",
    "Drupal Production Support",
    "Jenkins CI/CD",
    "AWS",
    "PHP",
    "WordPress",
    "SQL",
    "Amazon Linux 2",
    "CMS Migration",
    "AEM to Drupal",
    "Enterprise Web Development",
    "Neil John Gonzales",
  ],
  alternates: {
    canonical: "/case-studies/drupal",
  },
  openGraph: {
    title:
      "Enterprise Drupal Web Development & Production Support | Neil John Gonzales",
    description:
      "Drupal case study covering enterprise web development, Jenkins CI/CD, AWS infrastructure, WordPress, SQL, production support, and CMS migration activities.",
    url: "/case-studies/drupal",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Enterprise Drupal Web Development & Production Support | Neil John Gonzales",
    description:
      "Drupal development case study covering enterprise applications, CI/CD, AWS, production support, and CMS migration.",
  },
};


export default function DrupalCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            Case Study · 02
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 sm:text-5xl md:text-6xl">
            Enterprise Drupal Development & Production Support
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-xl sm:leading-9">
            Supporting enterprise Drupal and WordPress applications across
            development, deployment, cloud infrastructure, database
            operations, upgrades, and production support.
          </p>
        </div>
      </section>

      {/* Project Overview */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-4 md:gap-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Role
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Software Developer — Drupal
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Company
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Yondu, Inc.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Period
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Sep 2022 – Apr 2024
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Environment
            </p>

            <p className="mt-3 font-medium text-zinc-950 dark:text-white">
              Enterprise Web Applications
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Project Overview
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4">
              Working across the CMS, application, and infrastructure stack.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              At Yondu, Inc., I worked as a Software Developer specializing in
              Drupal, maintaining and supporting enterprise-level client
              applications and websites using Drupal and WordPress.
            </p>

            <p>
              My responsibilities extended beyond CMS development into
              deployment, production updates, AWS infrastructure monitoring,
              database operations, application development, platform upgrades,
              and technical documentation.
            </p>

            <p>
              This role provided hands-on experience across the different
              layers required to maintain enterprise web applications in
              production environments.
            </p>
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              My Role
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Development, deployment, infrastructure, and support.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
            {[
              "Maintained and supported enterprise Drupal applications and websites.",
              "Supported enterprise WordPress applications and websites.",
              "Managed deployment processes and production updates through Jenkins CI/CD pipelines.",
              "Monitored and maintained AWS EC2 infrastructure.",
              "Worked with AWS Auto Scaling Groups and health checks.",
              "Developed and optimized SQL queries for backend operations, reporting, and system enhancements.",
              "Contributed to Android application development using existing ReactJS codebases.",
              "Performed WordPress core, plugin, and PHP version upgrades.",
              "Supported upgrades within Amazon Linux 2 environments.",
              "Created technical documentation and knowledge transfer materials.",
              "Managed secure server access and file transfers using SSH, MobaXterm, and FileZilla.",
              "Participated in enterprise migration initiatives from Adobe Experience Manager to Drupal CMS.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:p-8"
              >
                <p className="font-medium leading-7 text-zinc-950 dark:text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Workflow */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Delivery Workflow
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              From development through production support.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-8">
              My responsibilities covered multiple stages of the application
              lifecycle, from development and code delivery through deployment,
              environment validation, and production support.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-5">
            {[
              "Development",
              "Code Delivery",
              "Jenkins CI/CD",
              "Environment Validation",
              "Production Support",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
              >
                <p className="text-sm font-medium text-zinc-400 dark:text-zinc-500">
                  0{index + 1}
                </p>

                <p className="mt-4 font-semibold text-zinc-950 dark:text-white">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-zinc-400 dark:text-zinc-500">
            Simplified representative workflow based on the responsibilities
            described in my professional experience.
          </p>
        </div>
      </section>

      {/* CI/CD */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              CI/CD & Deployment
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Supporting reliable application deployments.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              I managed deployment processes and production updates using
              Jenkins CI/CD pipelines, connecting development activities with
              the requirements of production environments.
            </p>

            <p>
              This included supporting deployment-related activities,
              validating environments, and assisting with production updates
              for enterprise applications.
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-2">
              {[
                "Jenkins CI/CD",
                "Deployment Processes",
                "Production Updates",
                "Environment Validation",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="font-medium text-zinc-950 dark:text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AWS */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Cloud Infrastructure
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Monitoring and maintaining AWS production environments.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              I monitored and maintained AWS cloud infrastructure supporting
              enterprise applications, including EC2 instances, Auto Scaling
              Groups, and health checks.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
            {[
              {
                title: "EC2",
                description:
                  "Monitoring and maintaining application server instances in AWS.",
              },
              {
                title: "Auto Scaling Groups",
                description:
                  "Supporting environments using AWS Auto Scaling infrastructure.",
              },
              {
                title: "Health Checks",
                description:
                  "Monitoring application environment health and infrastructure status.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8"
              >
                <h3 className="text-xl font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Database & Application Development */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Application & Data
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Working beyond the CMS layer.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              My work also involved developing and optimizing SQL queries for
              backend operations, reporting, and system enhancements.
            </p>

            <p>
              I also contributed to Android application development using
              existing ReactJS codebases, giving me practical exposure beyond
              traditional web CMS development.
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-2">
              {[
                "SQL Queries",
                "Backend Operations",
                "Reporting",
                "System Enhancements",
                "ReactJS",
                "Android Development",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="font-medium text-zinc-950 dark:text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WordPress & Linux */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Platform Maintenance
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Maintaining enterprise WordPress environments.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            <p>
              Alongside Drupal, I supported enterprise WordPress environments,
              including core, plugin, and PHP version upgrades.
            </p>

            <p>
              These upgrades were performed within Amazon Linux 2 environments,
              requiring attention to application compatibility and production
              stability.
            </p>

            <div className="flex flex-wrap gap-3 pt-3">
              {[
                "WordPress Core",
                "WordPress Plugins",
                "PHP Upgrades",
                "Amazon Linux 2",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Server Access */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Server Operations
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Secure access and operational support.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              I managed secure server access and file transfer activities as
              part of application maintenance and deployment-related work.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 sm:mt-12">
            {["SSH", "MobaXterm", "FileZilla", "Secure File Transfer"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Documentation
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Turning technical work into reusable knowledge.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              I created technical documentation and knowledge transfer
              materials covering system upgrades and maintenance procedures,
              helping preserve operational knowledge and support consistent
              technical processes.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Technical Documentation",
                "Knowledge Transfer Materials",
                "Upgrade Procedures",
                "Maintenance Procedures",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="font-medium text-zinc-950 dark:text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AEM Migration */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-100 px-6 py-10 text-zinc-950 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-white sm:px-8 sm:py-12 md:px-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Additional Experience
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:mt-4 md:text-4xl">
              AEM → Drupal migration
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-8">
              I also participated in an enterprise migration initiative from
              Adobe Experience Manager (AEM) to Drupal CMS. This provided
              practical exposure to the challenges involved in transitioning
              applications and content between enterprise CMS platforms.
            </p>

            <a
              href="/case-studies/aem-drupal"
              className="mt-6 inline-flex text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-500 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300 dark:hover:decoration-zinc-500"
            >
              Read the AEM → Drupal case study →
            </a>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
              Outcome
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4 md:text-4xl">
              Building a broader understanding of enterprise web systems.
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              This experience strengthened my ability to work across the
              application lifecycle, combining Drupal and WordPress development
              with CI/CD, cloud infrastructure, databases, operating systems,
              server operations, upgrades, and production support.
            </p>

            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              It also gave me practical experience working with the systems
              surrounding a CMS rather than treating the CMS as an isolated
              application.
            </p>

            <blockquote className="mt-8 border-l-4 border-zinc-300 pl-6 text-lg leading-8 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 sm:text-xl sm:leading-9">
              Enterprise CMS development requires more than application code.
              Understanding deployment, infrastructure, databases, servers,
              and production operations is essential to maintaining reliable
              digital experiences.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
                Technology
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-4">
                The stack behind the work.
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-3">
              {[
                "Drupal",
                "WordPress",
                "PHP",
                "ReactJS",
                "SQL",
                "AWS",
                "EC2",
                "Auto Scaling Groups",
                "Health Checks",
                "Jenkins",
                "CI/CD",
                "Git",
                "Amazon Linux 2",
                "SSH",
                "MobaXterm",
                "FileZilla",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-sm">
            What I Learned
          </p>

          <blockquote className="mt-5 max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-white sm:mt-6 sm:text-3xl md:text-4xl">
            Enterprise CMS development is not just about building features. It
            also requires understanding deployment, infrastructure,
            databases, production support, and the systems around the
            application.
          </blockquote>
        </div>
      </section>

      {/* Navigation */}
      <CaseStudyNavigation
        previous={{
          label: "Sitecore",
          href: "/case-studies/sitecore",
        }}
        next={{
          label: "AEM → Drupal",
          href: "/case-studies/aem-drupal",
        }}
      />
    </main>
  );
}
export default function SitecoreCaseStudy() {
  return (
    <main>
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Case Study 01
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-950 md:text-6xl">
            Enterprise Sitecore CMS Operations
          </h1>

          <p className="mt-6 text-xl leading-8 text-zinc-600">
            Multi-region CMS support, quality management, troubleshooting,
            documentation, and digital content delivery.
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-y border-zinc-200 py-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="text-sm text-zinc-500">Role</p>
            <p className="mt-2 font-medium">Senior Digital Specialist</p>
          </div>

          <div>
            <p className="text-sm text-zinc-500">CMS</p>
            <p className="mt-2 font-medium">Sitecore</p>
          </div>

          <div>
            <p className="text-sm text-zinc-500">Period</p>
            <p className="mt-2 font-medium">2017 – 2022</p>
          </div>

          <div>
            <p className="text-sm text-zinc-500">Regions</p>
            <p className="mt-2 font-medium">
              APAC · EMEA · LATAM
            </p>
          </div>
        </div>

        <div className="mt-16 space-y-16">
          <section>
            <h2 className="text-3xl font-semibold tracking-tight">
              Overview
            </h2>

            <p className="mt-5 leading-8 text-zinc-600">
              During my time as a Senior Digital Specialist at Datawords
              Philippines, I supported enterprise Sitecore and Drupal projects
              across APAC, EMEA, LATAM, and Russian regions.
            </p>

            <p className="mt-4 leading-8 text-zinc-600">
              My responsibilities included CMS implementation support,
              troubleshooting, production quality, QA, documentation, project
              planning, and collaboration with international teams.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold tracking-tight">
              My Role
            </h2>

            <ul className="mt-5 space-y-3 text-zinc-600">
              <li>• Supported enterprise Sitecore projects.</li>
              <li>• Provided lead support for APAC Sitecore projects.</li>
              <li>• Assisted with CMS implementation and troubleshooting.</li>
              <li>• Supported production quality processes.</li>
              <li>• Performed QA and linguistic reviews.</li>
              <li>• Created operational and onboarding documentation.</li>
              <li>• Supported project estimation and scheduling.</li>
              <li>• Facilitated onboarding and technical training.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-semibold tracking-tight">
              CMS Delivery Workflow
            </h2>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-8">
              <div className="flex min-w-[700px] items-center justify-between gap-4 text-center text-sm">
                <span className="rounded-xl bg-white px-4 py-4 shadow-sm">
                  Project Request
                </span>

                <span>→</span>

                <span className="rounded-xl bg-white px-4 py-4 shadow-sm">
                  CMS Implementation
                </span>

                <span>→</span>

                <span className="rounded-xl bg-white px-4 py-4 shadow-sm">
                  QA
                </span>

                <span>→</span>

                <span className="rounded-xl bg-white px-4 py-4 shadow-sm">
                  Review
                </span>

                <span>→</span>

                <span className="rounded-xl bg-white px-4 py-4 shadow-sm">
                  Production
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-zinc-500">
              Simplified representative workflow based on my enterprise CMS
              experience.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold tracking-tight">
              Multi-Region Experience
            </h2>

            <p className="mt-5 leading-8 text-zinc-600">
              The projects I supported covered multiple international regions,
              requiring coordination across different teams and delivery
              requirements.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {["APAC", "EMEA", "LATAM", "Russian Regions"].map(
                (region) => (
                  <div
                    key={region}
                    className="rounded-2xl border border-zinc-200 p-6"
                  >
                    <p className="font-medium">{region}</p>
                  </div>
                )
              )}
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold tracking-tight">
              Documentation & Knowledge Transfer
            </h2>

            <p className="mt-5 leading-8 text-zinc-600">
              Beyond CMS operations, I created operational guidelines,
              onboarding documentation, workflow procedures, and Confluence
              documentation. I also supported onboarding and technical
              training for team members.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold tracking-tight">
              What I Learned
            </h2>

            <blockquote className="mt-6 border-l-4 border-zinc-300 pl-6 text-xl leading-9 text-zinc-700">
              Enterprise CMS delivery is not only about managing content. It
              also requires structured processes, quality assurance,
              documentation, technical troubleshooting, planning, and
              collaboration between teams.
            </blockquote>
          </section>

          <section>
            <h2 className="text-3xl font-semibold tracking-tight">
              Technologies & Skills
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Sitecore",
                "CMS Operations",
                "CMS Implementation",
                "Troubleshooting",
                "QA",
                "Linguistic Review",
                "Localization",
                "Confluence",
                "Project Planning",
                "Technical Training",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-zinc-100 px-4 py-2 text-sm text-zinc-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
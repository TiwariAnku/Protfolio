

import { HiBriefcase } from "react-icons/hi2";

export const Exprience = () => {
  return (
    <section id="experience" className="relative py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <span
            className="inline-block mb-3 px-4 py-1.5 rounded-full
            border border-border bg-bg-card
            text-xs tracking-wide text-text-secondary"
          >
            Experience
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Hands-on industry experience through
            <span className="text-accent"> internship</span>
          </h2>

          <p className="mt-4 text-text-secondary">
            Practical exposure to real-world development, teamwork,
            and production-level workflows.
          </p>
        </div>

        {/* Experience Card */}
        <div
          className="relative rounded-2xl bg-bg-card
          border border-border p-8 md:p-10
          transition-all duration-500
          hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
        >
          {/* Accent line */}
          <div className="absolute left-0 top-0 h-full w-1
            bg-accent rounded-l-2xl" />

          <div className="flex flex-col md:flex-row md:items-start gap-8">

            {/* Left — Icon & Duration */}
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-xl
                bg-bg-primary border border-border
                flex items-center justify-center text-accent">
                <HiBriefcase className="text-xl" />
              </div>

              <p className="mt-4 text-sm text-text-muted">
                3 Months
              </p>
            </div>

            {/* Right — Details */}
            <div>
              <h3 className="text-xl font-semibold text-text-primary">
                Full Stack Developer Intern
              </h3>

              <p className="mt-1 text-text-secondary">
                Aryahs World Infotech
              </p>

              <p className="mt-4 max-w-3xl text-text-secondary leading-relaxed">
                During my internship at Aryahs World Infotech, I worked
                as a Full Stack Developer Intern where I gained hands-on
                experience in building, enhancing, and maintaining
                web applications. I collaborated with team members to
                understand real project requirements and deliver
                clean, scalable solutions.
              </p>

              {/* Responsibilities */}
              <ul className="mt-6 space-y-3 text-sm text-text-secondary">
                <li className="flex gap-2">
                  <span className="w-2 h-2 mt-2 rounded-full bg-accent" />
                  Developed responsive user interfaces using modern
                  frontend technologies.
                </li>
                <li className="flex gap-2">
                  <span className="w-2 h-2 mt-2 rounded-full bg-accent" />
                  Worked on backend integration and basic full-stack
                  workflows.
                </li>
                <li className="flex gap-2">
                  <span className="w-2 h-2 mt-2 rounded-full bg-accent" />
                  Improved understanding of databases, APIs, and
                  system-level concepts.
                </li>
                <li className="flex gap-2">
                  <span className="w-2 h-2 mt-2 rounded-full bg-accent" />
                  Gained exposure to professional development practices
                  and teamwork.
                </li>
              </ul>

              {/* Certificate */}
              <div className="mt-6">
                <span
                  className="inline-flex items-center gap-2
                  rounded-full bg-bg-primary border border-border
                  px-4 py-2 text-xs text-text-secondary"
                >
                  ✔ Internship Certificate Available
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

import { HiArrowUpRight } from "react-icons/hi2";

export const Projects = () => {
  const projects = [
    {
      title: "Career Guidance Platform",
      description:
        "A web platform that helps students explore career paths through structured guidance, assessments, and learning resources.",
      tech: ["React", "Tailwind CSS", "UI/UX"],
    },
    {
      title: "Healthcare Support System",
      description:
        "A digital solution focused on improving patient interaction and data organization with a clean, user-friendly interface.",
      tech: ["React", "Design System", "Accessibility"],
    },
    {
      title: "Cross-Platform Mobile App",
      description:
        "A Flutter-based application designed for consistent performance and seamless user experience across devices.",
      tech: ["Flutter", "Mobile UI", "Cross-Platform"],
    },
  ];

  return (
    <section id="projects" className="relative py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="inline-block mb-3 px-4 py-1.5 rounded-full
            border border-border bg-bg-card
            text-xs tracking-wide text-text-secondary"
          >
            Projects
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Selected work that reflects my
            <span className="text-accent"> skills & learning</span>
          </h2>

          <p className="mt-4 text-text-secondary">
            A collection of projects where I focused on clean design,
            thoughtful user experience, and practical implementation.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl
              bg-bg-card border border-border p-6
              transition-all duration-500
              hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
            >
              {/* Accent line */}
              <div
                className="absolute top-0 left-0 h-1 w-0
                bg-accent rounded-t-2xl
                transition-all duration-500
                group-hover:w-full"
              />

              <h3 className="text-lg font-semibold text-text-primary">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border
                    bg-bg-primary/60 px-3 py-1 text-xs
                    text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action */}
              <div className="mt-6 flex items-center gap-2 text-sm
                font-medium text-accent">
                View Project
                <HiArrowUpRight className="transition-transform
                  group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import { HiArrowUpRight } from "react-icons/hi2";

export const Projects = () => {
  const projects = [
    {
      id: "01",
      title: "Career Guidance Platform",
      description:
        "A web platform that helps students explore career paths through structured guidance, assessments, and learning resources.",
      tech: ["React", "Tailwind CSS", "UI/UX"],
      link: "https://careergenai.in/",
    },
    {
  id: "02",
  title: "NexSalon Management Platform",
  description:
    "A full-stack, role-based management application featuring real-time appointment dispatching, client booking flows, and automated staff scheduling workflows.",
  tech: ["Next.js", "Firebase", "Tailwind CSS"],
  link: "https://www.nexsalon.com/en",
},
   {
  id: "03",
  title: "Pooja Travels Rental Portal",
  description:
    "A premium end-to-end car rental and corporate mobility system featuring interactive reservation dispatchers, real-time client booking logs, and flexible route tracking forms.",
  tech: ["React", "MongoDB", "Tailwind CSS"],
  link: "https://pooja-travels-eta.vercel.app/",
}
  ];

  return (
    <section id="projects" className="relative py-28 bg-[#090b0e] overflow-hidden select-none">
      {/* Premium Ambient Geometric Glow */}
      <div className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] bg-blue-600/[0.03] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-5%] w-[400px] h-[400px] bg-indigo-600/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <span
            className="inline-block mb-4 px-4 py-1 rounded-full
            border border-white/5 bg-white/[0.02]
            text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400"
          >
            Selected Artifacts
          </span>

          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight leading-none">
            Selected work that reflects my{" "}
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500">
              skills & learning
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-slate-400 font-light leading-relaxed max-w-2xl">
            A architectural showcase of systems built with structured codebases, modular interface frameworks, and real-world utility deployment optimization.
          </p>
        </div>

        {/* Dynamic Project Layout Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const CardComponent = project.link !== "#" ? "a" : "div";
            
            return (
              <CardComponent
                key={index}
                href={project.link !== "#" ? project.link : undefined}
                target={project.link !== "#" ? "_blank" : undefined}
                rel={project.link !== "#" ? "noopener noreferrer" : undefined}
                className={`group relative rounded-2xl bg-[#0f1217] border border-white/[0.04] p-8
                transition-all duration-500 flex flex-col justify-between h-full
                hover:border-indigo-500/30 hover:bg-[#12161d] hover:shadow-2xl hover:shadow-black/50 ${
                  project.link !== "#" ? "cursor-pointer" : ""
                }`}
              >
                <div>
                  {/* Class Identity Structural Index Tag */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-mono text-indigo-400/60 font-bold tracking-widest">
                      // {project.id}
                    </span>
                    {project.link !== "#" && (
                      <span className="text-[8px] uppercase tracking-widest font-black bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded">
                        Live System
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-400 font-light">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Clean Technical Chipsets */}
                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.03]
                        bg-black/30 px-2.5 py-1 text-[10px] font-medium tracking-wide
                        text-slate-400 group-hover:border-white/10 group-hover:text-slate-300 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Operational Interactive Anchor */}
                  <div className="mt-6 pt-4 border-t border-white/[0.02] flex items-center gap-1.5 text-xs
                    font-bold uppercase tracking-widest text-indigo-400">
                    <span>{project.link !== "#" ? "Launch Platform" : "Review Core"}</span>
                    <HiArrowUpRight className="text-sm transition-transform duration-300
                      group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </CardComponent>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};
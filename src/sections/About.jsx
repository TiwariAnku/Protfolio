export const About = () => {
  return (
    <section
      id="about"
      className="relative py-15 bg-bg-primary"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full
            border border-border bg-bg-card
            text-xs tracking-wide text-text-secondary">
            About Me
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Passionate about building meaningful
            <span className="text-accent"> digital experiences</span>
          </h2>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* Left — Description */}
          <div className="space-y-6 text-text-secondary leading-relaxed">
            <p>
              I am an <span className="text-text-primary font-medium">IT student</span> with a strong
              interest in designing and developing modern, user-centric applications.
              I enjoy transforming ideas into clean, functional, and visually appealing
              digital experiences.
            </p>

            <p>
              My skill set spans across <span className="text-text-primary font-medium">
              UI/UX design, frontend development, and system fundamentals</span>.
              I have hands-on experience working with
              React and Flutter to build responsive interfaces,
              while also maintaining a solid understanding of
              operating systems and Linux environments.
            </p>

            <p>
              In addition, I am deeply curious about emerging technologies.
              I actively explore <span className="text-text-primary font-medium">
              Artificial Intelligence and Machine Learning</span> concepts,
              focusing on how intelligent systems can enhance real-world applications.
              I believe in continuous learning and improving through practical projects.
            </p>
          </div>

{/* Right — Skills Card */}
<div
  className="bg-bg-card border border-border rounded-2xl p-8
  transition-all duration-500
  hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
>
  <h3 className="text-lg font-semibold text-text-primary mb-6">
     Strengths
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
    {[
      "User-Centered Design Thinking",
      "Modern Frontend Architecture",
      "Component-Based Development",
      " Mobile Development",
      "System-Level Understanding (OS)",
      "Linux Command-Line Proficiency",
      "Data-Driven & Logical Thinking",
      "Continuous Learning Mindset",
    ].map((skill, index) => (
      <div
        key={skill}
        className="flex items-center gap-3
        rounded-lg border border-border
        px-4 py-3 text-text-secondary
        bg-bg-primary/40
        transition-all duration-300
        hover:text-text-primary hover:bg-bg-primary
        hover:translate-x-1"
        style={{
          animation: `fadeUp 0.6s ease forwards`,
          animationDelay: `${index * 0.08}s`,
          opacity: 0,
        }}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-accent" />
        {skill}
      </div>
    ))}
  </div>
</div>

        

        </div>
      </div>
    </section>
  );
};

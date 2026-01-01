import { HiStar } from "react-icons/hi2";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Project Mentor",
      role: "Senior Developer",
      message:
        "Ankita demonstrated strong dedication and a clear understanding of modern development practices. Her ability to learn quickly and apply concepts effectively was impressive throughout the internship.",
    },
    {
      name: "Team Lead",
      role: "Aryahs World Infotech",
      message:
        "She consistently delivered clean and well-structured work. Ankita showed great enthusiasm for UI/UX and frontend development while adapting well to professional workflows.",
    },
    {
      name: "Peer Developer",
      role: "Intern Teammate",
      message:
        "Working with Ankita was a great experience. She is collaborative, detail-oriented, and always eager to improve her technical and problem-solving skills.",
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="inline-block mb-3 px-4 py-1.5 rounded-full
            border border-border bg-bg-card
            text-xs tracking-wide text-text-secondary"
          >
            Testimonials
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            What people say about my
            <span className="text-accent"> work & collaboration</span>
          </h2>

          <p className="mt-4 text-text-secondary">
            Feedback from mentors and teammates reflecting my learning,
            teamwork, and professional growth.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="relative rounded-2xl bg-bg-card
              border border-border p-6
              transition-all duration-500
              hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
            >
              {/* Quote mark */}
              <div className="absolute -top-3 -left-3
                w-10 h-10 rounded-full bg-accent
                flex items-center justify-center
                text-white text-lg font-bold">
                “
              </div>

              {/* Stars */}
              <div className="flex gap-1 text-accent mb-4">
                {[...Array(5)].map((_, i) => (
                  <HiStar key={i} />
                ))}
              </div>

              {/* Message */}
              <p className="text-sm leading-relaxed text-text-secondary">
                {item.message}
              </p>

              {/* Footer */}
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-medium text-text-primary">
                  {item.name}
                </p>
                <p className="text-xs text-text-muted">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

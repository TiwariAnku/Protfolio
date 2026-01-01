import { HiArrowRight } from "react-icons/hi";
import profile from "@/assets/profile.png";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center
      bg-bg-primary overflow-hidden"
    >
      {/* Background glow (desktop only) */}
      <div className="hidden md:block absolute top-1/4 -left-32
        w-[420px] h-[420px] bg-accent/20 rounded-full blur-3xl" />
      <div className="hidden md:block absolute bottom-20 -right-32
        w-[360px] h-[360px] bg-accent-soft/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6
        flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-center">

        {/* IMAGE — mobile first */}
        <div className="flex justify-center md:justify-start">
          <div className="relative">

            {/* Soft ring */}
            <div className="absolute inset-0 rounded-full
              bg-gradient-to-tr from-accent to-accent-soft
              blur-lg opacity-25" />

            <div className="relative rounded-full p-1.5
              bg-bg-card border border-border">
              <img
                src={profile}
                alt="Ankita Tiwari"
                className="w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80
                rounded-full object-cover"
              />
            </div>

          </div>
        </div>

        {/* CONTENT */}
        <div className="text-center md:text-left">

          <span className="inline-block mb-4 px-4 py-1.5 rounded-full
            border border-border bg-bg-card
            text-xs tracking-wide text-text-secondary">
            IT Student • React Developer
          </span>

          <h1 className="text-4xl md:text-5xl xl:text-6xl
            font-bold leading-tight text-text-primary">
            Crafting modern,
            <br />
            <span className="text-accent">high-quality web</span> experiences
          </h1>

          <p className="mt-5 max-w-xl mx-auto md:mx-0 text-text-secondary">
            I’m Ankita, an IT student and frontend developer focused on
            building clean, responsive, and user-friendly interfaces
            using React and Tailwind CSS.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4
            justify-center md:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2
              rounded-full bg-accent px-6 py-3 text-sm font-medium text-white
              transition hover:bg-accent-soft hover:gap-3"
            >
              Let’s Talk
              <HiArrowRight />
            </a>

            <a
              href="/resume.pdf"
              className="inline-flex items-center justify-center
              rounded-full border border-border px-6 py-3
              text-sm font-medium text-text-primary
              transition hover:bg-bg-card"
            >
              Download Resume
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 flex gap-8 text-sm
            justify-center md:justify-start">
            <div>
              <p className="text-xl font-semibold text-text-primary">10+</p>
              <p className="text-text-muted">Projects</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-text-primary">3+</p>
              <p className="text-text-muted">Year Learning</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-text-primary">100%</p>
              <p className="text-text-muted">Passion</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

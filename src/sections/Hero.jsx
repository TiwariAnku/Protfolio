import { HiArrowRight } from "react-icons/hi";
import { FiCode, FiCpu, FiTerminal, FiGlobe } from "react-icons/fi";

export const Hero = () => {
  return (
    <section
      id="home"
      // Removed min-h-screen to fix the bottom crowding. Added generous, intentional padding top and bottom.
      className="relative w-full bg-bg-primary overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 flex items-center"
    >
      {/* Background glow effects */}
      <div className="hidden md:block absolute top-1/4 -left-32 w-[420px] h-[420px] bg-accent/20 rounded-full blur-3xl" />
      <div className="hidden md:block absolute bottom-20 -right-32 w-[360px] h-[360px] bg-accent-soft/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COLUMN: CONTENT */}
        <div className="md:col-span-7 text-center md:text-left order-2 md:order-1">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-border bg-bg-card/50 backdrop-blur-sm text-xs tracking-wide text-text-secondary">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            IT Student • Frontend Developer
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-text-primary">
            Crafting modern,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-soft">
              high-quality web
            </span>{" "}
            experiences
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl mx-auto md:mx-0 text-base md:text-lg text-text-secondary leading-relaxed">
            I’m <span className="text-text-primary font-medium">Ankita Tiwari</span>, 
            an Information Technology student with a strong foundation in frontend 
            web development and core technology concepts.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-accent-soft hover:gap-4 shadow-lg shadow-accent/20"
            >
              Let’s Talk <HiArrowRight className="text-base" />
            </a>

            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border bg-bg-card/30 backdrop-blur-sm px-7 py-3.5 text-sm font-medium text-text-primary transition-all duration-300 hover:bg-bg-card"
            >
              View Resume
            </a>
          </div>

          {/* Perfected Stats Spacing (Increased top margin to clear the buttons beautifully) */}
          <div className="mt-16 md:mt-24 pt-8 border-t border-border/60 grid grid-cols-3 gap-8 max-w-md mx-auto md:mx-0">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">5+</p>
              <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mt-1.5">Projects</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">3+</p>
              <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mt-1.5">Yrs Learning</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">100%</p>
              <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mt-1.5">Passion</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: VISUAL CONFIG CARD */}
        <div className="md:col-span-5 flex justify-center md:justify-end order-1 md:order-2 w-full">
          <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
            
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-accent/10 to-transparent blur-xl" />
            <div className="absolute w-[110%] h-[110%] border border-dashed border-border/40 rounded-full animate-[spin_60s_linear_infinite] hidden sm:block" />
            
            <div className="relative w-full bg-bg-card border border-border rounded-2xl p-6 shadow-2xl backdrop-blur-md transform hover:-translate-y-2 transition-transform duration-500">
              
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/60">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-text-muted">ankita.config</span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-start gap-2.5 text-text-secondary">
                  <FiTerminal className="text-accent mt-0.5 text-sm" />
                  <div>
                    <span className="text-accent font-semibold">~$</span> npm init frontend-dev
                  </div>
                </div>

                <div className="bg-bg-primary/50 border border-border/40 rounded-lg p-3 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-2 text-text-primary">
                      <FiCode className="text-accent" /> React / Next.js
                    </span>
                    <span className="text-text-muted font-bold">95%</span>
                  </div>
                  <div className="w-full bg-border/40 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-accent h-full w-[95%] rounded-full" />
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="flex items-center gap-2 text-text-primary">
                      <FiGlobe className="text-accent-soft" /> Tailwind CSS
                    </span>
                    <span className="text-text-muted font-bold">90%</span>
                  </div>
                  <div className="w-full bg-border/40 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-accent to-accent-soft h-full w-[90%] rounded-full" />
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="flex items-center gap-2 text-text-primary">
                      <FiCpu className="text-accent" /> JavaScript / TS
                    </span>
                    <span className="text-text-muted font-bold">85%</span>
                  </div>
                  <div className="w-full bg-border/40 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-accent h-full w-[85%] rounded-full" />
                  </div>
                </div>

                <div className="text-text-muted text-[11px] bg-bg-primary/30 p-2.5 rounded border border-border/20">
                  <p className="text-accent-soft">// Current Focus</p>
                  <p><span className="text-text-primary">const</span> status = <span className="text-accent">"Building Scalable UIs"</span>;</p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
import { useState, useEffect } from "react";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-6">
        <nav
          className={`mt-4 flex h-16 items-center justify-between rounded-2xl
          border border-border transition-all duration-300
          ${
            scrolled
              ? "bg-bg-primary/80 backdrop-blur-xl shadow-lg"
              : "bg-bg-primary/60 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
         <h1 className="relative left-5 text-lg font-semibold tracking-wide text-text-primary">
  Ankita<span className="text-accent">.</span>
</h1>


          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 text-sm">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="relative text-text-secondary transition-colors
                  hover:text-text-primary
                  after:absolute after:-bottom-1 after:left-0
                  after:h-[2px] after:w-0 after:bg-accent
                  after:transition-all after:duration-300
                  hover:after:w-full"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className=" inline-flex items-center justify-center
    rounded-full bg-accent px-5 py-2 text-sm font-medium text-white
    transition hover:bg-accent-soft"
          >
            Let’s Talk
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-xl text-text-primary"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div
            className="mt-3 rounded-2xl border border-border
            bg-bg-primary/90 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-5 px-6 py-6 text-sm text-text-secondary">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="transition hover:text-text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <a
                href="#contact"
                className="mt-2 inline-flex items-center justify-center
                rounded-full bg-accent px-5 py-2 font-medium text-white"
              >
                Let’s Talk
              </a>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

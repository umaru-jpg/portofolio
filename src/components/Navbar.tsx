import Link from "next/link";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#timeline", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Tech Stack" },
];

export default function Navbar() {
  return (
    <header className="max-w-6xl mx-auto px-4 pt-6 sticky top-4 z-50">
      <div className="bg-white/90 backdrop-blur-md border-2 border-brand-dark rounded-full px-5 py-3 flex items-center justify-between shadow-line transition-all duration-300 hover:shadow-line-hover interactive">
        <Link
          href="#about"
          className="flex items-center gap-2.5 font-heading font-bold text-lg tracking-tight group interactive"
        >
          <div className="w-8 h-8 rounded-full border-2 border-brand-dark bg-brand-lime flex items-center justify-center font-mono font-bold text-sm transition-all group-hover:shadow-lime-glow group-hover:scale-110">
            &lt;/&gt;
          </div>
          <span>
            Umar<span className="text-neutral-400 font-normal"> A.I</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-heading font-semibold text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative hover:text-brand-dark transition-all group interactive"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-lime transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className="bg-brand-dark text-white font-heading font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-all border-2 border-brand-dark hover:shadow-dark-glow interactive"
        >
          Contact Me
        </Link>
      </div>
    </header>
  );
}

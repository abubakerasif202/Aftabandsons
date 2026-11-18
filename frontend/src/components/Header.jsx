import { useEffect, useState } from "react";
import { Menu, Phone, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { SITE, NAV } from "../constants/site";

const Logo = () => (
  <a
    href="#home"
    data-testid="nav-logo"
    aria-label="Aftab & Sons Transport — home"
    className="transition-transform duration-200 hover:scale-[1.02]"
  >
    <img
      src="/assets/logo-horizontal.webp"
      alt="Aftab & Sons Transport — Australia Keeps Moving"
      width="2172"
      height="724"
      fetchPriority="high"
      decoding="async"
      className="h-auto w-[172px] sm:w-[205px] md:w-[232px]"
    />
  </a>
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frameId;

    const updateScrollState = () => {
      frameId = undefined;

      setScrolled((current) => {
        const next = window.scrollY > 40;
        return current === next ? current : next;
      });

      // Bottom-of-page guard: activate contact when scrolled near document bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("contact");
        return;
      }

      const sections = NAV.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    const onScroll = () => {
      if (frameId === undefined) {
        frameId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#C0C0C0]/15 bg-[#0A0A0A]/95 shadow-[0_4px_30px_rgba(0,0,0,0.85)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Subtle top brand hairline */}
      <div className={`h-[2px] w-full transition-opacity duration-300 ${scrolled ? "opacity-100 bg-gradient-to-r from-[#C81010] via-[#D4AF37] to-[#C81010]" : "opacity-0"}`} />

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:gap-8 xl:flex"
          data-testid="nav-desktop"
        >
          {NAV.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                data-testid={`nav-link-${sectionId}`}
                className={`group relative py-1 text-sm font-semibold tracking-[0.18em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] ${
                  isActive
                    ? "text-[#D4AF37]"
                    : "text-[#C0C0C0] hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[#D4AF37] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}

          {/* Operational live status indicator */}
          <div className="hidden 2xl:flex items-center gap-2 border border-[#D4AF37]/30 bg-[#141414]/90 px-3 py-1.5 text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase select-none">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-radar-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4AF37]" />
            </span>
            <span>Direct Linehaul</span>
          </div>

          <a
            href="#contact"
            data-testid="nav-quote-button"
            className="btn-shine-overlay group relative flex items-center gap-2 bg-[#C81010] px-6 py-3 font-display text-lg tracking-[0.12em] text-white uppercase transition-all duration-200 hover:bg-[#A00D0D] hover:shadow-[0_0_24px_rgba(200,16,16,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </nav>

        <div className="xl:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button
                data-testid="nav-mobile-menu-button"
                aria-label="Open menu"
                className="flex h-11 w-11 items-center justify-center border border-[#C0C0C0]/30 text-white transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-l border-[#C0C0C0]/15 bg-[#0A0A0A] p-0"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Use the navigation links to browse Aftab &amp; Sons Transport.
              </SheetDescription>
              <div className="relative flex h-full flex-col px-8 pt-20">
                <div className="corner-bracket-tl" />
                <div className="corner-bracket-br" />
                {NAV.map((item) => {
                  const sectionId = item.href.replace("#", "");
                  const isActive = activeSection === sectionId;
                  return (
                    <SheetClose asChild key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        data-testid={`nav-mobile-link-${sectionId}`}
                        className={`border-b border-[#C0C0C0]/10 py-4 font-display text-2xl tracking-[0.1em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          isActive
                            ? "text-[#D4AF37]"
                            : "text-white hover:text-[#D4AF37]"
                        }`}
                      >
                        {item.label}
                      </a>
                    </SheetClose>
                  );
                })}
                <SheetClose asChild>
                  <a
                    href="#contact"
                    data-testid="nav-mobile-quote-button"
                    className="btn-shine-overlay mt-8 bg-[#C81010] px-6 py-4 text-center font-display text-xl tracking-[0.12em] text-white uppercase hover:bg-[#A00D0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    Request a Quote
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href={SITE.phoneHref}
                    data-testid="nav-mobile-call-link"
                    className="mt-6 flex items-center gap-3 text-sm tracking-wider text-[#C0C0C0] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" />
                    {SITE.phoneDisplay}
                  </a>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;

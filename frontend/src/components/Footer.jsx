import { Phone, Mail, MessageCircle, ArrowUp } from "lucide-react";
import { SITE } from "../constants/site";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "Routes", href: "#routes" },
  { label: "Safety", href: "#safety" },
  { label: "About", href: "#about" },
  { label: "Request a Quote", href: "#contact" },
];

const CONTACT_LINK = "flex min-h-[44px] items-center gap-3 transition-colors hover:text-snow";

const Footer = () => {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer data-testid="site-footer" className="bg-carbon">
      {/* Twilight horizon: a quiet gradient and one gold line close the page. */}
      <div
        className="h-32 border-b border-gold/50 bg-gradient-to-b from-carbon via-graphite to-gold/20 sm:h-48"
        aria-hidden="true"
      />

      <div className="scene-wrap py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-6 lg:gap-x-12">
          <div className="md:col-span-5">
            <img
              src="/assets/logo-horizontal.webp"
              alt="Aftab & Sons Transport — Australia Keeps Moving"
              width="2172"
              height="724"
              loading="lazy"
              decoding="async"
              className="h-auto w-[260px] sm:w-[320px]"
            />
            <p className="type-body mt-6 max-w-xs text-steel">{SITE.line1}</p>
          </div>

          <nav aria-label="Footer" data-testid="footer-nav" className="md:col-span-3">
            <p className="type-label">Explore</p>
            <ul className="mt-4">
              {LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    data-testid={`footer-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex min-h-[44px] items-center text-sm text-steel transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="type-label">Contact</p>
            <ul className="mt-4 text-sm text-steel">
              <li>
                <a href={SITE.phoneHref} data-testid="footer-phone-link" className={CONTACT_LINK}>
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-whatsapp-link"
                  className={CONTACT_LINK}
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} data-testid="footer-email-link" className={CONTACT_LINK}>
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span className="min-w-0 break-all">{SITE.email}</span>
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top of page"
              data-testid="footer-back-to-top"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 border border-silver/30 px-4 text-xs font-bold uppercase tracking-[0.2em] text-silver transition-colors hover:border-gold hover:text-gold"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-silver/20 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-xs uppercase tracking-[0.2em] text-steel">
              &copy; {new Date().getFullYear()} {SITE.name}
            </p>
            <a
              href="https://abwebstudio.com.au"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AB Digital Solutions"
              data-testid="footer-developer-link"
              className="inline-flex min-h-[44px] w-[155px] items-center opacity-85 transition-opacity hover:opacity-100 sm:w-[200px]"
            >
              <img
                src="/assets/ab-digital-solutions-footer.webp"
                alt="AB Digital Solutions"
                width="672"
                height="309"
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </a>
          </div>
          <p className="font-display text-base uppercase tracking-[0.3em] text-gold">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

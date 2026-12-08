import { ArrowRight } from "lucide-react";
import { IMAGES, SITE } from "../constants/site";

// No JavaScript animation here: headline and actions are visible on first paint.
const Hero = () => (
  <section
    id="home"
    data-testid="hero-section"
    className="relative flex min-h-[100svh] items-end overflow-hidden bg-carbon"
  >
    <div className="absolute inset-0">
      <picture>
        <source srcSet={IMAGES.hero} type="image/webp" />
        <img
          src={IMAGES.heroJpg}
          alt="Illustrative B-double on an outback highway at sunset"
          width="1376"
          height="768"
          className="slow-push h-full w-full object-cover object-[30%_center] md:object-center"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero-image-shade absolute inset-0" />
    </div>

    <div className="hero-content scene-wrap relative z-10 pb-32 pt-32 xl:pb-20">
      <p data-testid="hero-eyebrow" className="hero-eyebrow type-label mb-5">
        {SITE.name}
      </p>
      <h1 data-testid="hero-headline" className="type-hero text-snow">
        <span className="sr-only">Aftab &amp; Sons Transport — </span>
        Australia
        <br />
        Keeps <span className="text-brand">Moving</span>
      </h1>
      <p data-testid="hero-subline" className="hero-subline type-body mt-6 text-snow">
        {SITE.line1} Truck transport and B-double freight for Australian businesses, from
        local deliveries to interstate freight.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href="#contact" data-testid="hero-quote-button" className="btn-primary">
          <span>Request a Freight Quote</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </a>
        <a href="#services" data-testid="hero-services-button" className="btn-secondary">
          Explore Our Services
        </a>
      </div>
    </div>
  </section>
);

export default Hero;

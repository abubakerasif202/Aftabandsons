import { ArrowUpRight } from "lucide-react";
import Reveal from "./motion/Reveal";
import { SERVICES } from "../constants/site";

// Storyboard scene 02: a still, wide-road pause before the services. No factual copy.
const ScaleBand = () => (
  <div
    data-testid="services-scale-band"
    className="relative isolate flex min-h-[60svh] items-end overflow-hidden"
  >
    <img
      src="/assets/service-interstate-freight.webp"
      alt=""
      loading="lazy"
      decoding="async"
      width="1200"
      height="900"
      sizes="100vw"
      className="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-carbon via-carbon/40 to-transparent" />
    <div className="scene-wrap pb-24">
      <Reveal>
        <p className="type-scene max-w-4xl text-snow">The scale of Australia</p>
      </Reveal>
    </div>
    <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-16 w-px bg-gold" />
  </div>
);

// DOM order stays image then text for mobile; desktop alternates with `order`.
const ServiceSpread = ({ service, index, onSelectService }) => {
  const isReversed = index % 2 === 1;

  return (
    <div
      data-testid={`service-spread-${service.id}`}
      className="grid grid-cols-1 border-t border-silver/25 md:grid-cols-12"
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden md:col-span-7 md:aspect-[16/11] ${
          isReversed ? "md:order-2" : ""
        }`}
      >
        <img
          src={service.image}
          alt={`Illustrative photograph for ${service.title}`}
          loading="lazy"
          decoding="async"
          width="1200"
          height="900"
          sizes="(min-width: 768px) 58vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col items-start justify-center px-5 py-10 sm:px-8 md:col-span-5 lg:px-14">
        <span
          data-testid={`service-index-${service.id}`}
          className="font-display text-3xl tracking-wider text-gold"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="type-sub mt-4 text-snow">{service.title}</h3>
        <p className="type-body mt-4 text-steel">{service.description}</p>
        <a
          href="#contact"
          onClick={() => onSelectService?.(service.title)}
          data-testid={`service-card-${service.id}`}
          className="btn-secondary mt-8 text-center"
        >
          Enquire about {service.title}
          <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-gold" />
        </a>
      </div>
    </div>
  );
};

const Services = ({ onSelectService }) => (
  <section
    id="services"
    data-testid="services-section"
    className="relative border-b border-silver/25 bg-carbon"
  >
    <ScaleBand />

    <div className="scene-wrap py-16 sm:py-24">
      <Reveal>
        <p className="type-label mb-4">What We Move</p>
        <h2 data-testid="services-heading" className="type-scene max-w-5xl text-snow">
          Freight Services Built for Australian Business
        </h2>
      </Reveal>
    </div>

    {SERVICES.map((service, index) => (
      <Reveal key={service.id}>
        <ServiceSpread service={service} index={index} onSelectService={onSelectService} />
      </Reveal>
    ))}
  </section>
);

export default Services;

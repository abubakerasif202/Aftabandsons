import Reveal from "./motion/Reveal";
import { IMAGES, SITE } from "../constants/site";

// Layout classes stagger the portraits; the photographs themselves stay untouched.
const OWNERS = [
  {
    image: IMAGES.owner1,
    name: "Muhammad Samar Aftab",
    alt: "Muhammad Samar Aftab of Aftab & Sons Transport",
    width: 1145,
    height: 1374,
    layout: "sm:col-span-6",
  },
  {
    image: IMAGES.owner2,
    name: "Muhammad Umer Aftab",
    alt: "Muhammad Umer Aftab of Aftab & Sons Transport",
    width: 1122,
    height: 1402,
    layout: "sm:col-span-6 sm:mt-24",
  },
];

const FREIGHT_LINKS = ["Truck Transport", "B-Double Freight", "Local Deliveries", "Interstate Freight"];

const About = () => (
  <section id="about" data-testid="about-section" className="bg-carbon py-20 sm:py-32">
    <div className="scene-wrap">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="type-label flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            About Us
          </p>
          <h2
            data-testid="about-heading"
            className="mt-6 font-display text-5xl uppercase leading-[0.95] text-snow sm:text-6xl xl:text-7xl"
          >
            Built on People.
            <br />
            <span className="text-brand">Driven by Australia.</span>
          </h2>
          <p className="type-body mt-8 text-silver">
            {SITE.name} is a family-driven Australian transport business focused
            on truck transport and B-double freight for business customers.
          </p>
          <p className="type-body mt-5 text-steel">
            From local deliveries to interstate freight, each enquiry is assessed
            around its freight requirements.
          </p>
          <ul className="mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {FREIGHT_LINKS.map((label) => (
              <li key={label} className="border-t border-silver/20">
                <a
                  href="#contact"
                  className="flex min-h-[44px] items-center text-xs font-bold uppercase tracking-[0.2em] text-silver transition-colors hover:text-gold"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-12 sm:gap-6 lg:col-span-7">
          {OWNERS.map((owner, i) => (
            <Reveal key={owner.name} className={owner.layout}>
              <figure data-testid={`about-owner-${i + 1}`}>
                <img
                  src={owner.image}
                  alt={owner.alt}
                  loading="lazy"
                  decoding="async"
                  width={owner.width}
                  height={owner.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 55vw, 100vw"
                  className="h-auto w-full"
                />
                <figcaption className="mt-4 border-t border-gold/60 pt-4 font-display text-2xl uppercase tracking-wide text-snow">
                  {owner.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;

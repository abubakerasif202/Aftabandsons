import Reveal from "./motion/Reveal";
import { IMAGES, SITE } from "../constants/site";

const OWNERS = [
  {
    image: IMAGES.owner1,
    name: "Muhammad Samar Aftab",
    alt: "Muhammad Samar Aftab of Aftab & Sons Transport",
  },
  {
    image: IMAGES.owner2,
    name: "Muhammad Umer Aftab",
    alt: "Muhammad Umer Aftab of Aftab & Sons Transport",
  },
];

const About = () => (
  <section
    id="about"
    data-testid="about-section"
    className="relative bg-[#0A0A0A] py-24 sm:py-32"
  >
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.4em] text-[#D4AF37] uppercase">
            <span className="h-px w-10 bg-[#D4AF37]" />
            About Us
          </p>
          <h2
            data-testid="about-heading"
            className="font-display text-5xl tracking-wide text-white uppercase sm:text-6xl"
          >
            Built on People.
            <br />
            <span className="text-[#C81010]">Driven by Australia.</span>
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-[#C0C0C0]">
            {SITE.name} is a family-driven Australian transport business focused
            on truck transport and B-double freight for business customers.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
            From local deliveries to interstate freight, each enquiry is assessed
            around its freight requirements.
          </p>
          <div className="mt-10 flex flex-wrap gap-2.5 sm:gap-3 border-t border-[#C0C0C0]/15 pt-8">
            {["Truck Transport", "B-Double Freight", "Local Deliveries", "Interstate Freight"].map((word) => (
              <a
                key={word}
                href="#contact"
                className="border border-[#C0C0C0]/15 bg-[#141414] px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] text-[#C0C0C0] uppercase transition-all duration-300 hover:border-[#D4AF37] hover:text-white hover:bg-[#0A0A0A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
              >
                {word}
              </a>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {OWNERS.map((owner, i) => (
            <Reveal key={owner.name} delay={0.15 + i * 0.15} className={i === 1 ? "sm:mt-12" : ""}>
              <figure
                data-testid={`about-owner-${i + 1}`}
                className="group relative border border-[#C0C0C0]/15 bg-[#141414] transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-[0_16px_36px_rgba(0,0,0,0.85)]"
              >
                <div className="corner-bracket-tl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="corner-bracket-br opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="overflow-hidden relative">
                  <img
                    src={owner.image}
                    alt={owner.alt}
                    loading="lazy"
                    decoding="async"
                    width={i === 0 ? 1145 : 1122}
                    height={i === 0 ? 1374 : 1402}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
                </div>
                <figcaption className="border-t border-[#C0C0C0]/15 bg-[#0A0A0A] p-3 sm:px-5 sm:py-4">
                  <span className="block text-xs sm:text-sm font-bold text-white transition-colors group-hover:text-[#D4AF37]">
                    {owner.name}
                  </span>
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

import Reveal from "./motion/Reveal";
import { SAFETY_PILLARS } from "../constants/site";

const SafetyStandards = () => (
  <section id="safety" data-testid="safety-section" className="bg-carbon py-20 sm:py-32">
    <div className="scene-wrap">
      <Reveal>
        <p data-testid="safety-eyebrow" className="type-label flex items-center gap-4">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          <span>Core Operational Pillars</span>
        </p>
        <h2 data-testid="safety-heading" className="type-scene mt-6 max-w-5xl text-snow">
          Foundations of Reliability
        </h2>
        <p className="type-body mt-6 text-steel">
          Verifiable principles ensuring consistent commercial performance across every long-haul consignment.
        </p>
      </Reveal>

      <ol className="mt-16 border-b border-silver/20 sm:mt-24">
        {SAFETY_PILLARS.map((pillar, i) => (
          <li
            key={pillar.id}
            data-testid={`safety-pillar-${pillar.id}`}
            className="border-t border-silver/20"
          >
            <Reveal className="grid grid-cols-1 gap-4 py-8 sm:py-12 lg:grid-cols-12 lg:items-baseline lg:gap-8">
              <span className="type-label lg:col-span-2" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="type-sub text-snow lg:col-span-5">{pillar.title}</h3>
              <p className="type-body text-steel lg:col-span-5">{pillar.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default SafetyStandards;

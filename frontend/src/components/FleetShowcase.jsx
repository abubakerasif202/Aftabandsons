import { useState } from "react";
import { IMAGES, INSPECTION_SUBJECTS } from "../constants/site";

const FleetShowcase = () => {
  const [selectedId, setSelectedId] = useState(INSPECTION_SUBJECTS[0].id);

  return (
    <section
      id="fleet"
      data-testid="fleet-showcase-section"
      className="border-b border-silver/15 bg-carbon py-20 sm:py-28"
    >
      <div className="scene-wrap">
        <p className="type-label">Fleet &amp; Maintenance</p>
        <h2
          data-testid="fleet-showcase-heading"
          className="type-scene mt-4 max-w-4xl text-snow"
        >
          Engineered for the Long Haul
        </h2>
        <p className="type-body mt-5 text-silver">
          Select a subject to look closer at the parts and practices behind
          long-distance freight.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <figure>
              {/* Hotspot percentages map to the uncropped image box. */}
              <div className="relative">
                <img
                  src={IMAGES.chassis}
                  alt="Illustrative prime mover chassis, coupling and axles"
                  loading="lazy"
                  decoding="async"
                  width="1376"
                  height="768"
                  className="block h-auto w-full"
                />
                <div className="hidden md:block">
                  {INSPECTION_SUBJECTS.filter((subject) => subject.x !== undefined).map((subject) => {
                    const isSelected = subject.id === selectedId;
                    return (
                      <button
                        key={subject.id}
                        type="button"
                        aria-label={`Show ${subject.title} on picture`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(subject.id)}
                        style={{ left: `${subject.x}%`, top: `${subject.y}%` }}
                        className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                      >
                        <span
                          aria-hidden="true"
                          className={`block rotate-45 border-2 border-gold transition-all motion-reduce:transition-none ${
                            isSelected ? "h-5 w-5 bg-gold" : "h-3.5 w-3.5 bg-carbon/80"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
              <figcaption className="type-label mt-3">Illustrative</figcaption>
            </figure>

            {/* Entries share one grid cell so selections crossfade without layout shift. */}
            <div
              data-testid="fleet-selected-panel"
              aria-live="polite"
              className="mt-6 grid border-t border-gold pt-6"
            >
              {INSPECTION_SUBJECTS.map((subject) => {
                const isSelected = subject.id === selectedId;
                return (
                  <div
                    key={subject.id}
                    aria-hidden={!isSelected}
                    className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${
                      isSelected ? "visible opacity-100" : "invisible opacity-0"
                    }`}
                  >
                    <h3 className="type-sub text-snow">{subject.title}</h3>
                    <p className="type-body mt-3 text-silver">
                      {subject.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <ul
            aria-label="Inspection subjects"
            className="border-t border-silver/20 lg:col-span-4"
          >
            {INSPECTION_SUBJECTS.map((subject) => {
              const isSelected = subject.id === selectedId;
              const descriptionId = `inspection-${subject.id}-description`;
              return (
                <li key={subject.id} className="border-b border-silver/20 pb-4">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-describedby={descriptionId}
                    onClick={() => setSelectedId(subject.id)}
                    className={`flex min-h-[48px] w-full items-center border-l-2 pl-4 text-left text-base font-bold transition-colors ${
                      isSelected
                        ? "border-gold text-gold"
                        : "border-transparent text-snow hover:text-gold"
                    }`}
                  >
                    {subject.title}
                  </button>
                  <p
                    id={descriptionId}
                    className="pl-[18px] text-sm leading-relaxed text-steel"
                  >
                    {subject.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FleetShowcase;

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Reveal from "./motion/Reveal";
import { IMAGES, SITE } from "../constants/site";

// Full-bleed twilight interlude: parallax outback road with the brand promise.
const Signature = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      data-testid="signature-section"
      className="relative flex min-h-[90svh] items-end overflow-hidden bg-carbon"
    >
      <motion.div
        className="absolute inset-x-0 -top-[10%] h-[120%]"
        style={reduce ? undefined : { y }}
      >
        <img
          src={IMAGES.signature}
          alt="Illustrative B-double crossing an open outback highway at sunset"
          loading="lazy"
          decoding="async"
          width="1774"
          height="887"
          sizes="100vw"
          className="h-full w-full object-cover object-[35%_center] md:object-center"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/60 to-transparent"
        aria-hidden="true"
      />

      <div className="scene-wrap relative z-10 pb-16 pt-40 sm:pb-24">
        <Reveal>
          <p className="type-label flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <span>{SITE.name}</span>
          </p>
          <h2 data-testid="signature-headline" className="type-scene mt-6 max-w-5xl text-snow">
            {SITE.signatureLine}
          </h2>
          <div className="mt-8 h-1 w-20 bg-brand" aria-hidden="true" />
          <a href="#contact" className="btn-secondary mt-10">
            <span>Discuss Commercial Linehaul</span>
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Signature;

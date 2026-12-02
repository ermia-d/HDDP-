import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const WORDS = ["biosensors", "sleep data", "HRV signals", "real datasets", "breathing patterns"];
// Widest word — used to reserve a fixed slot so the headline never reflows as
// the typewriter cycles through words of different lengths.
const LONGEST_WORD = WORDS.reduce((a, b) => (b.length > a.length ? b : a), "");

function useTypewriter(words: string[], speed = 75, pause = 1800) {
  const [display, setDisplay] = useState(words[0]);
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && charIdx === words[wordIdx].length) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      t = setTimeout(() => {
        const next = charIdx + (deleting ? -1 : 1);
        setCharIdx(next);
        setDisplay(words[wordIdx].substring(0, next));
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export function Hero() {
  const word = useTypewriter(WORDS);

  return (
    <section className="bg-background pt-20 pb-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Two-column hero — large headline left, descriptor right */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16 items-start">

          {/* Left: massive headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground">
              Health data{" "}
              <span className="font-serif-italic font-normal">design</span>
              {" "}and{" "}
              {/* Fixed-width slot sized to the longest word so the headline
                  never changes height as the typewriter cycles. */}
              <span className="relative inline-block align-bottom whitespace-nowrap">
                <span aria-hidden className="invisible">{LONGEST_WORD}</span>
                <span className="absolute inset-0 underline underline-offset-4 decoration-[0.06em]">
                  {word}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block w-[0.06em] h-[0.85em] bg-foreground ml-1 align-middle"
                  />
                </span>
              </span>
            </h1>
          </motion.div>

          {/* Right: descriptor + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
            className="space-y-6 pb-2"
          >
            <p className="text-base text-foreground/70 leading-relaxed">
              A hands-on platform empowering designers to turn real health signals into meaningful everyday interventions — no deep technical background needed.
            </p>
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground/40">
              Creative Innovation 2026 · HvA Digital Life Research Group
            </p>
            <div className="flex flex-row gap-3 pt-2">
              <a
                href="/resources"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded bg-brand-orange text-white hover:bg-brand-orange/90 transition-colors"
              >Explore the Resources →</a>
              <a
                href="/datasets"
                className="inline-flex items-center justify-center text-sm font-medium px-5 py-2.5 rounded border border-border text-foreground hover:bg-secondary transition-colors"
              >
                Browse Datasets
              </a>
            </div>
          </motion.div>
        </div>

        {/* Dark feature card — like Anthropic's dark content cards */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="mt-14 rounded-2xl bg-foreground text-background overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="p-10 lg:p-14 flex flex-col justify-between min-h-[280px]">
              <p className="text-xs font-semibold uppercase tracking-widest text-background/40 mb-6">
                Featured Research
              </p>
              <div>
                <h2 className="font-display-serif text-[clamp(2.4rem,4vw,3.2rem)] leading-[1.1] text-background mb-4">From Sensor Data to Health Impact</h2>
                <p className="text-sm text-background/60 leading-relaxed max-w-sm mb-6">
                  Using design to transform sensor-derived physiological data into engaging, human-centered health experiences for prevention and promotion.
                </p>
                <a href="#" className="inline-flex items-center text-sm font-semibold text-background hover:text-background/80 transition-colors border border-background/20 rounded px-4 py-2">
                  Read the case study →
                </a>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center bg-background/5 border-l border-background/10 p-14">
              {/* Abstract data-viz glyph */}
              <svg width="180" height="180" viewBox="0 0 180 180" fill="none" className="opacity-30">
                <circle cx="90" cy="90" r="80" stroke="white" strokeWidth="1"/>
                <circle cx="90" cy="90" r="55" stroke="white" strokeWidth="1"/>
                <circle cx="90" cy="90" r="28" stroke="white" strokeWidth="1"/>
                <line x1="10" y1="90" x2="170" y2="90" stroke="white" strokeWidth="0.75"/>
                <line x1="90" y1="10" x2="90" y2="170" stroke="white" strokeWidth="0.75"/>
                <line x1="33" y1="33" x2="147" y2="147" stroke="white" strokeWidth="0.75"/>
                <line x1="147" y1="33" x2="33" y2="147" stroke="white" strokeWidth="0.75"/>
                {[0,1,2,3,4,5,6,7].map((i) => {
                  const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
                  const r1 = 28, r2 = 80;
                  return (
                    <circle
                      key={i}
                      cx={90 + r2 * Math.cos(angle)}
                      cy={90 + r2 * Math.sin(angle)}
                      r="3"
                      fill="white"
                    />
                  );
                })}
                {[0,1,2,3,4,5].map((i) => {
                  const angle = (i / 6) * Math.PI * 2 - Math.PI / 6;
                  return (
                    <circle
                      key={i}
                      cx={90 + 55 * Math.cos(angle)}
                      cy={90 + 55 * Math.sin(angle)}
                      r="2"
                      fill="white"
                      opacity="0.6"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

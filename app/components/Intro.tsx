"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { markIntroDone } from "./intro-state";
import { setScrollLocked } from "./SmoothScroll";

const word = "Sanjida";

export default function Intro() {
  const [visible, setVisible] = useState(true);
  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => `${Math.round(v)}`.padStart(3, "0"));
  const bar = useTransform(progress, (v) => `scaleX(${v / 100})`);

  useEffect(() => {
    setScrollLocked(true);
    const controls = animate(progress, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        setVisible(false);
        setScrollLocked(false);
        window.setTimeout(markIntroDone, 180);
      },
    });
    return () => controls.stop();
  }, [progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink text-blush-50"
          exit={{ clipPath: "inset(0% 0% 100% 0% round 0 0 50% 50%)" }}
          initial={{ clipPath: "inset(0% 0% 0% 0% round 0 0 0% 0%)" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex overflow-hidden font-display text-[clamp(3.5rem,13vw,10rem)] italic leading-[1.05]">
            {word.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%", rotate: 8 }}
                animate={{ y: "0%", rotate: 0 }}
                exit={{ y: "-110%", transition: { duration: 0.5, delay: i * 0.025, ease: [0.76, 0, 0.24, 1] } }}
                transition={{ duration: 0.9, delay: 0.08 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.div
            className="mt-6 flex w-[min(320px,70vw)] items-center gap-4 font-sans text-xs uppercase tracking-[0.3em] text-blush-200/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <span>Brand &amp; UI</span>
            <div className="relative h-px flex-1 overflow-hidden bg-blush-50/15">
              <motion.div className="absolute inset-0 origin-left bg-rose-400" style={{ transform: bar }} />
            </div>
            <motion.span className="tabular-nums">{pct}</motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

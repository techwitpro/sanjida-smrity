"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { FiverrWordmark } from "./ui/BrandIcons";
import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs, links } from "../lib/data";
import { FadeUp, RevealWords } from "./ui/Reveal";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-paper py-28 sm:py-36">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <FadeUp className="mb-5 flex items-center gap-2 text-sm text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            FAQ
          </FadeUp>
          <RevealWords
            as="h2"
            text="Questions, answered."
            className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1] tracking-[-0.03em]"
          />
          <FadeUp delay={0.15} className="mt-10">
            <div className="flex items-center gap-4 rounded-3xl border border-line bg-cream p-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                <Image src="/images/sanjida-avatar.jpg" alt="Sanjida Smrity" fill sizes="56px" className="object-cover" />
                <span className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-cream bg-emerald-500" />
              </div>
              <div className="text-sm">
                <div className="text-ink">Something else on your mind?</div>
                <p className="mt-0.5 text-sm text-ink-soft">
                  <a
                    href={links.fiverr}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-rose-600 underline decoration-rose-300 underline-offset-4 hover:decoration-rose-600"
                  >
                    Message me on <FiverrWordmark className="h-[12px] text-rose-600" />
                  </a>
                  , I reply within the hour.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <FadeUp key={f.q} delay={i * 0.04} y={16}>
                <button onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={isOpen}>
                  <span className={`font-display text-[clamp(1.25rem,2vw,1.6rem)] leading-snug tracking-tight transition-colors ${isOpen ? "text-rose-600" : "text-ink group-hover:text-rose-600"}`}>
                    {f.q}
                  </span>
                  <motion.span
                    className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border"
                    animate={{
                      rotate: isOpen ? 135 : 0,
                      backgroundColor: isOpen ? "#2d1422" : "rgba(0,0,0,0)",
                      borderColor: isOpen ? "#2d1422" : "#efd5dc",
                      color: isOpen ? "#fdeef0" : "#2d1422",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={{ y: -8 }}
                        animate={{ y: 0 }}
                        className="max-w-[620px] pb-7 text-[16px] leading-relaxed text-ink-soft"
                      >
                        {f.a}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

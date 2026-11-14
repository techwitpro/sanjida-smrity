"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { MapPin, Star } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { milestones, reviews, stats, tools } from "../lib/data";
import { scrollToTarget } from "./SmoothScroll";
import { AdobeAppIcon, CanvaIcon, FigmaLogo, FiverrWordmark } from "./ui/BrandIcons";
import Odometer from "./ui/Odometer";
import { FadeUp, RevealWords, ScrubText } from "./ui/Reveal";

/* ------------------------------------------------------------------ */
/* Visuals for each chapter of the journey (all real material)          */
/* ------------------------------------------------------------------ */

function Photo({ src, alt, position = "50% 30%" }: { src: string; alt: string; position?: string }) {
  return <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 90vw, 400px" className="object-cover" style={{ objectPosition: position }} />;
}

function FirstProfile() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#fdf3f0] px-8 text-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-full ring-[6px] ring-white shadow-[0_16px_30px_-18px_rgba(45,20,34,0.5)] lg:h-36 lg:w-36">
        <Image src="/journey/first-profile.png" alt="Sanjida's first Fiverr profile picture" fill sizes="144px" className="object-cover" />
      </div>
      <div className="mt-4 font-display text-2xl lg:mt-6">Sanjida Smrity</div>
      <div className="mt-1 text-sm text-ink-soft">Graphic designer · Bangladesh</div>
      <div className="mt-4 flex lg:mt-6 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs text-ink-soft shadow-sm">
        My first profile on <FiverrWordmark className="h-[11px] text-ink" />
      </div>
    </div>
  );
}

function ReviewStack() {
  const picks = reviews.slice(0, 3);
  return (
    <div className="relative flex h-full flex-col justify-center gap-3 bg-blush-50 p-6">
      {picks.map((r, i) => (
        <motion.div
          key={r.name}
          className={`rounded-2xl bg-white p-4 shadow-[0_10px_24px_-18px_rgba(45,20,34,0.45)] ${i === 2 ? "max-lg:hidden" : ""}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.08, type: "spring", stiffness: 220, damping: 22 }}
          style={{ marginLeft: i * 10, marginRight: (2 - i) * 10 }}
        >
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className={`h-3 w-3 ${s < r.stars ? "fill-[#ffb33e] text-[#ffb33e]" : "fill-ink/10 text-ink/10"}`} />
            ))}
          </div>
          <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-ink">{r.text}</p>
          <p className="mt-2 text-[11px] text-ink-soft">
            {r.name} · {r.country}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

const collage = ["/work/morqo.png", "/work/recola.jpg", "/work/skincare.jpg", "/work/nurox.jpg"];

function ProjectCollage() {
  return (
    <div className="grid h-full grid-cols-2 grid-rows-2 gap-1.5 bg-paper p-1.5">
      {collage.map((src, i) => (
        <motion.div
          key={src}
          className="relative overflow-hidden rounded-[14px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 + i * 0.07, type: "spring", stiffness: 200, damping: 22 }}
        >
          <Image src={src} alt="Project by Sanjida" fill sizes="(max-width: 1024px) 45vw, 200px" className="object-cover" />
        </motion.div>
      ))}
    </div>
  );
}

type Chapter = { key: string; label: string; visual: ReactNode };

const intro: Chapter = {
  key: "intro",
  label: "Sanjida Smrity",
  visual: <Photo src="/journey/portrait-cafe.jpg" alt="Portrait of Sanjida Smrity" position="55% 35%" />,
};

const chapterVisuals: ReactNode[] = [
  <FirstProfile key="first" />,
  <ReviewStack key="reviews" />,
  <Photo key="office" src="/journey/techwitpro-townhall.jpg" alt="Sanjida speaking at the Techwitpro town hall" position="50% 30%" />,
  <ProjectCollage key="projects" />,
  <Photo key="toprated" src="/journey/top-rated.jpg" alt="Sanjida celebrating Fiverr Top Rated Seller" position="50% 30%" />,
];

const chapters: Chapter[] = milestones.map((m, i) => ({ key: m.title, label: m.title, visual: chapterVisuals[i] }));

/* ------------------------------------------------------------------ */
/* Sticky frame that follows the journey                                */
/* ------------------------------------------------------------------ */

function JourneyFrame({ active, onJump }: { active: number; onJump: (i: number) => void }) {
  const chapter = active < 0 ? intro : chapters[active];
  const all = [intro, ...chapters];

  return (
    <div className="mx-auto w-full max-w-[400px] lg:max-w-[min(400px,calc((100svh-190px)*0.8))]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-blush-100 shadow-[0_30px_60px_-40px_rgba(45,20,34,0.45)]">
        <AnimatePresence initial={false}>
          <motion.div
            key={chapter.key}
            className="absolute inset-0"
            initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.25 } }}
            transition={{ clipPath: { duration: 0.75, ease: [0.76, 0, 0.24, 1] }, scale: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } }}
          >
            {chapter.visual}
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={chapter.key}
              className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-[13px] font-medium text-ink shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {active < 0 && <MapPin className="h-3.5 w-3.5 text-rose-500" />}
              {active < 0 ? "Dhaka, Bangladesh" : chapter.label}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-5 flex gap-1.5" role="tablist" aria-label="Journey chapters">
        {all.map((c, i) => {
          const idx = i - 1;
          const on = idx === active;
          const done = idx < active;
          return (
            <button
              key={c.key}
              role="tab"
              aria-selected={on}
              aria-label={c.label}
              onClick={() => onJump(idx)}
              className="group relative h-6 flex-1"
            >
              <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-ink/10 transition-[height] duration-300 group-hover:h-1.5">
                <motion.span
                  className="absolute inset-0 origin-left rounded-full bg-rose-500"
                  initial={false}
                  animate={{ scaleX: on || done ? 1 : 0, opacity: done ? 0.45 : 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 30 }}
                />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ToolIcon({ name }: { name: string }) {
  if (name === "Figma")
    return (
      <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[#1e1e1e]">
        <FigmaLogo className="h-4 w-auto" />
      </span>
    );
  if (name === "Canva") return <CanvaIcon className="h-8 w-8" />;
  const app = name === "Illustrator" ? "Ai" : name === "Photoshop" ? "Ps" : "Id";
  return <AdobeAppIcon app={app} className="h-8 w-8" />;
}

export default function About() {
  const [active, setActive] = useState(-1);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    const line = window.innerHeight * 0.55;
    let next = -1;
    items.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top < line) next = i;
    });
    setActive((a) => (a === next ? a : next));
  });

  const jump = (i: number) => {
    if (i < 0) return scrollToTarget("#about");
    const el = items.current[i];
    if (el) scrollToTarget(window.scrollY + el.getBoundingClientRect().top - window.innerHeight * 0.4);
  };

  return (
    <section id="about" className="relative overflow-x-clip bg-paper py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-[400px_1fr] lg:gap-24">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <FadeUp>
              <JourneyFrame active={active} onJump={jump} />
            </FadeUp>
          </div>

          <div>
            <FadeUp className="mb-5 flex items-center gap-2 text-sm text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              About me
            </FadeUp>
            <RevealWords
              as="h2"
              text="Hi, I'm Sanjida."
              className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.05] tracking-[-0.03em]"
            />
            <ScrubText
              className="mt-8 font-display text-[clamp(1.3rem,2.2vw,1.8rem)] leading-[1.4] tracking-[-0.01em] text-ink"
              text="I'm a certified graphic and UI/UX designer from Bangladesh, and co-founder of Techwitpro, a digital studio with offices in Bangladesh, the USA and France. For six years I've helped founders turn ideas into brands that feel warm, clear and memorable."
            />

            <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
              {stats.map((s) => (
                <div key={s.label} className="bg-paper p-6">
                  <div className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none tracking-tight">
                    <Odometer value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-sm text-ink-soft">{s.label}</div>
                </div>
              ))}
            </div>

            <FadeUp className="mt-14">
              <h3 className="mb-4 text-sm font-medium text-ink">Tools I use every day</h3>
              <div className="flex flex-wrap gap-2.5">
                {tools.map((t) => (
                  <motion.span
                    key={t.name}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="flex items-center gap-2.5 rounded-2xl border border-line bg-cream py-2 pl-2 pr-4 text-sm"
                  >
                    <ToolIcon name={t.name} />
                    {t.name}
                  </motion.span>
                ))}
              </div>
            </FadeUp>

            <div className="mt-20">
              <h3 className="mb-10 text-sm font-medium text-ink">My journey</h3>
              <ol className="relative">
                <span className="absolute bottom-3 left-[7px] top-3 w-px bg-line" aria-hidden />
                {milestones.map((m, i) => {
                  const on = i === active;
                  const reached = i <= active;
                  return (
                    <li
                      key={m.title}
                      ref={(el) => void (items.current[i] = el)}
                      className="relative pb-14 pl-12 last:pb-0 lg:min-h-[34vh] lg:last:min-h-[48vh]"
                    >
                      <motion.span
                        className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-paper"
                        animate={{
                          backgroundColor: reached ? "#d9668a" : "#efd5dc",
                          scale: on ? 1.35 : 1,
                          boxShadow: on ? "0 0 0 6px rgba(217,102,138,0.15)" : "0 0 0 0px rgba(217,102,138,0)",
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      />
                      <motion.div animate={{ opacity: on ? 1 : 0.55 }} transition={{ duration: 0.4 }}>
                        <h4 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight tracking-tight">{m.title}</h4>
                        <p className="mt-2 max-w-[480px] text-[16px] leading-relaxed text-ink-soft">{m.text}</p>
                      </motion.div>
                      <div aria-hidden className="relative mt-6 aspect-[4/3] max-w-[420px] overflow-hidden rounded-2xl bg-blush-100 lg:hidden">
                        {chapterVisuals[i]}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

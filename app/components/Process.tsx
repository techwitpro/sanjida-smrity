"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, FileCode2, FileImage, FileText, FolderDown, MessageSquareText } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AdobeAppIcon, FigmaLogo } from "./ui/BrandIcons";
import { process } from "../lib/data";
import SectionHeader from "./ui/SectionHeader";

const STEP_MS = 5200;

const moodboards = [
  { src: "/process/moodboard-1.jpg", alt: "Vintage Mood color palette and photography moodboard" },
  { src: "/process/moodboard-2.jpg", alt: "Editorial collage moodboard with portrait and retro radio" },
  { src: "/process/moodboard-3.jpg", alt: "Muted Palette color swatches, camera and typography moodboard" },
];

const REST_SLOTS = [
  { x: "0%", y: 0, rotate: -1.5, scale: 1, opacity: 1, zIndex: 30 },
  { x: "18%", y: 8, rotate: 5.5, scale: 0.93, opacity: 0.96, zIndex: 20 },
  { x: "-18%", y: 12, rotate: -6.5, scale: 0.87, opacity: 0.92, zIndex: 10 },
];

const PEEL_SLOTS = [
  { x: "74%", y: -12, rotate: 10, scale: 0.94, opacity: 1, zIndex: 30 },
  { x: "-28%", y: 4, rotate: 1.5, scale: 0.96, opacity: 0.98, zIndex: 20 },
  { x: "-38%", y: 10, rotate: -4.5, scale: 0.9, opacity: 0.94, zIndex: 10 },
];

function Moodboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [order, setOrder] = useState<[number, number, number]>([0, 1, 2]);
  const [phase, setPhase] = useState<"rest" | "peel">("rest");

  useEffect(() => {
    if (!inView) return;
    if (phase === "rest") {
      if (reduced) return;
      const id = window.setTimeout(() => setPhase("peel"), 1250);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setOrder(([a, b, c]) => [b, c, a]);
      setPhase("rest");
    }, 480);
    return () => window.clearTimeout(id);
  }, [phase, inView, reduced]);

  const shuffleNow = () => {
    if (phase === "rest") setPhase("peel");
  };

  return (
    <div
      ref={ref}
      onClick={shuffleNow}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          shuffleNow();
        }
      }}
      aria-label="Shuffle moodboard cards"
      className="relative flex h-full cursor-pointer items-center justify-center select-none"
    >
      {moodboards.map((card, cardIdx) => {
        const slot = order.indexOf(cardIdx);
        const pose = (phase === "peel" ? PEEL_SLOTS : REST_SLOTS)[slot];
        return (
          <motion.div
            key={card.src}
            className="absolute aspect-[412/594] h-[78%] overflow-hidden rounded-[22px] bg-[#f9f1ee] shadow-[0_24px_44px_-24px_rgba(45,20,34,0.5)] ring-1 ring-ink/10"
            style={{ zIndex: pose.zIndex }}
            initial={false}
            animate={{
              x: pose.x,
              y: pose.y,
              rotate: pose.rotate,
              scale: pose.scale,
              opacity: pose.opacity,
            }}
            transition={{
              type: "spring",
              stiffness: phase === "peel" ? 135 : 105,
              damping: phase === "peel" ? 21 : 19,
              mass: 0.95,
            }}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              sizes="(max-width: 768px) 180px, 260px"
              className="scale-[1.02] object-cover"
              priority
            />
          </motion.div>
        );
      })}
    </div>
  );
}

function Concepts() {
  const tiles = [
    { img: "/services/recola-lineup.jpg", alt: "Recola packaging concept", span: "row-span-2" },
    { img: "/work/skincare.jpg", alt: "NuviàCare skincare brand concept" },
    { img: "/services/logo-avera.jpg", alt: "Avera logo concept" },
    { img: "/work/morqo.png", alt: "Morqo furniture brand identity concept", span: "col-span-2" },
    { img: "/services/logo-solara.jpg", alt: "Solara logo concept" },
    { img: "/services/logo-goodeats.jpg", alt: "GoodEats logo concept" },
    { img: "/work/fashion.jpg", alt: "Olivine fashion brand concept" },
  ];
  return (
    <div className="grid h-full grid-cols-3 grid-rows-3 gap-3">
      {tiles.map((t, i) => (
        <motion.div
          key={t.img}
          className={`relative overflow-hidden rounded-2xl bg-paper shadow-[0_12px_26px_-18px_rgba(45,20,34,0.4)] ring-1 ring-black/5 ${t.span ?? ""}`}
          initial={{ opacity: 0, scale: 0.72, rotate: i % 2 ? 5 : -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 18, delay: i * 0.06 }}
          whileHover={{ scale: 1.03 }}
        >
          <Image src={t.img} alt={t.alt} fill sizes="260px" className="object-cover" />
        </motion.div>
      ))}
    </div>
  );
}
function Refine() {
  const notes = ["Make the sun rays a touch thinner", "Try a warmer black for print", "Tighten the letter-spacing on the wordmark"];
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {notes.map((n, i) => (
        <motion.div
          key={n}
          className="flex items-center gap-3 rounded-2xl bg-paper p-4 shadow-[0_14px_30px_-22px_rgba(45,20,34,0.5)] ring-1 ring-line"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22, delay: 0.2 + i * 0.35 }}
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blush-100 text-rose-600"><MessageSquareText className="h-4 w-4" /></span>
          <span className="flex-1 text-sm">{n}</span>
          <motion.span
            className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-[11px] text-white"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15, delay: 0.7 + i * 0.35 }}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}

function Deliver() {
  const files: { ext: string; icon: ReactNode }[] = [
    { ext: "AI", icon: <AdobeAppIcon app="Ai" className="h-7 w-7" /> },
    { ext: "FIG", icon: <FigmaLogo className="h-7 w-auto" /> },
    { ext: "PDF", icon: <FileText className="h-6 w-6 text-[#e5252a]" /> },
    { ext: "SVG", icon: <FileCode2 className="h-6 w-6 text-[#ff9a00]" /> },
    { ext: "PNG", icon: <FileImage className="h-6 w-6 text-[#0d99ff]" /> },
  ];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-8">
      <div className="flex gap-3">
        {files.map((f, i) => (
          <motion.div
            key={f.ext}
            className="relative flex h-20 w-16 items-end justify-center rounded-xl bg-paper pb-2 shadow-[0_14px_30px_-20px_rgba(45,20,34,0.6)] ring-1 ring-line"
            initial={{ y: -60, opacity: 0, rotate: -12 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 14, delay: i * 0.12 }}
          >
            <span className="absolute right-0 top-0 h-4 w-4 rounded-bl-lg bg-blush-100" />
            <span className="absolute inset-x-0 top-4 flex justify-center">{f.icon}</span>
            <span className="text-[10px] font-semibold tracking-wide text-ink-soft">.{f.ext.toLowerCase()}</span>
          </motion.div>
        ))}
      </div>
      <div className="w-full max-w-[340px] rounded-2xl bg-paper p-4 ring-1 ring-line">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2"><FolderDown className="h-4 w-4 text-ink-soft" /> Brand files</span>
          <span className="text-ink-soft">AI · PDF · SVG · PNG</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-blush-100">
          <motion.div className="h-full rounded-full bg-rose-500" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2.4, delay: 0.6, ease: [0.65, 0, 0.35, 1] }} />
        </div>
        <motion.div className="mt-2 text-xs text-emerald-600" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
          Delivered
        </motion.div>
      </div>
    </div>
  );
}

const visuals = [Moodboard, Concepts, Refine, Deliver];

export default function Process() {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % process.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [step, cycle, inView]);

  const select = (i: number) => {
    setStep(i);
    setCycle((c) => c + 1);
  };

  const Visual = visuals[step];

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Process"
          title="How we'll work together."
          intro="A simple four-step process, from first message to final files."
        />

        <div ref={ref} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <ol className="space-y-2">
            {process.map((p, i) => {
              const active = i === step;
              return (
                <li key={p.title}>
                  <button
                    onClick={() => select(i)}
                    className={`relative w-full overflow-hidden rounded-3xl border p-6 text-left transition-colors duration-500 ${
                      active ? "border-line bg-paper shadow-[0_20px_50px_-35px_rgba(154,54,89,0.5)]" : "border-transparent hover:bg-paper/60"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${active ? "bg-rose-500" : "bg-ink/15"}`} />
                      <span className={`font-display text-2xl tracking-tight transition-colors ${active ? "text-ink" : "text-ink-soft/70"}`}>{p.title}</span>
                    </div>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pl-[26px] pt-3 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {active && (
                      <motion.span
                        key={`${step}-${cycle}-${inView}`}
                        className="absolute bottom-0 left-0 h-[2px] bg-rose-500"
                        initial={{ width: "0%" }}
                        animate={{ width: inView ? "100%" : "0%" }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="relative aspect-[5/4] overflow-hidden rounded-[36px] border border-line bg-blush-50 p-6 sm:p-10">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                className="relative h-full"
                initial={{ opacity: 0, filter: "blur(8px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                transition={{ duration: 0.4 }}
              >
                <Visual />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

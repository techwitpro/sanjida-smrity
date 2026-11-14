"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, FileCode2, FileImage, FileText, FolderDown, Heart, MessageSquareText } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AdobeAppIcon, FigmaLogo } from "./ui/BrandIcons";
import { process } from "../lib/data";
import SectionHeader from "./ui/SectionHeader";

const STEP_MS = 5200;

function Moodboard() {
  const tiles = [
    { c: "#f6c9d2", span: "row-span-2" },
    { img: "/work/skincare.jpg" },
    { c: "#f8cdb8" },
    { img: "/work/morqo.png", span: "col-span-2" },
    { c: "#2d1422", text: "Aa" },
    { c: "#fbe7b5" },
    { c: "#fffbfa" },
  ];
  return (
    <div className="grid h-full grid-cols-3 grid-rows-3 gap-3">
      {tiles.map((t, i) => (
        <motion.div
          key={i}
          className={`relative overflow-hidden rounded-2xl ${t.span ?? ""}`}
          style={{ background: t.c }}
          initial={{ opacity: 0, scale: 0.6, rotate: i % 2 ? 6 : -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 18, delay: i * 0.07 }}
        >
          {t.img && <Image src={t.img} alt="" fill sizes="240px" className="object-cover" />}
          {t.text && <span className="absolute inset-0 grid place-items-center font-display text-4xl italic text-blush-100">{t.text}</span>}        </motion.div>
      ))}
    </div>
  );
}

function Concepts() {
  const routes = ["avera", "solara", "goodeats"];
  return (
    <div className="relative flex h-full items-center justify-center">
      {routes.map((logo, i) => (
        <motion.div
          key={logo}
          className="absolute flex h-[58%] w-[40%] items-center justify-center rounded-2xl bg-[#f4f1ea] p-6 shadow-[0_20px_40px_-28px_rgba(45,20,34,0.45)] ring-1 ring-black/5"
          initial={{ rotate: 0, x: 0, opacity: 0, y: 30 }}
          animate={{ rotate: (i - 1) * 7, x: `${(i - 1) * 64}%`, y: i === 1 ? -12 : 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.1 + i * 0.08 }}
          style={{ zIndex: i === 1 ? 3 : 1 }}
        >
          <div className="relative h-full w-full">
            <Image src={`/logos/${logo}.png`} alt={`${logo} logo concept`} fill sizes="200px" className="object-contain" />
          </div>
          {i === 1 && (
            <span className="absolute -top-3 right-3 grid h-7 w-7 place-items-center rounded-full bg-rose-500 text-white shadow">
              <Heart className="h-3.5 w-3.5 fill-white" />
            </span>
          )}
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

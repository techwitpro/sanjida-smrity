"use client";

import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { BehanceIcon } from "./ui/BrandIcons";

type Logo = { file: string; name: string; ratio: number };

const logos: Logo[] = [
  { file: "ecoshook", name: "ecoshook", ratio: 4.55 },
  { file: "chocobakery", name: "Choco Bakery", ratio: 1.14 },
  { file: "solara", name: "Solara", ratio: 2.42 },
  { file: "avera", name: "Avera", ratio: 1.26 },
  { file: "echoedge", name: "EchoEdge", ratio: 4.11 },
  { file: "riso", name: "Riso", ratio: 0.68 },
  { file: "dare", name: "Dare", ratio: 3.11 },
  { file: "goodeats", name: "GoodEats", ratio: 1.13 },
  { file: "dabdri", name: "dabdri", ratio: 3.74 },
  { file: "manytalks", name: "ManyTalks", ratio: 1.62 },
  { file: "applymanager", name: "Apply Manager", ratio: 2.76 },
  { file: "peakplume", name: "PeakPlume", ratio: 1.16 },
];

// Optical sizing inside a fixed tile: wide wordmarks get less height than stacked marks.
const boxFor = (ratio: number) => {
  const h = Math.min(54, Math.round(50 * Math.pow(ratio, -0.42)));
  return { height: h, width: Math.min(150, Math.round(h * ratio)) };
};

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function Tile({ logo }: { logo: Logo }) {
  const box = boxFor(logo.ratio);
  return (
    <div className="group relative grid h-[112px] w-[208px] shrink-0 place-items-center overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-1 hover:border-blush-200 hover:shadow-[0_18px_36px_-26px_rgba(154,54,89,0.55)]">
      <div className="relative transition-transform duration-500 ease-out-soft group-hover:-translate-y-2.5" style={box}>
        <Image src={`/logos/${logo.file}.png`} alt={`${logo.name} logo designed by Sanjida`} fill sizes="150px" className="object-contain" />
      </div>
      <span className="absolute inset-x-0 bottom-2.5 translate-y-3 text-center text-[11px] text-ink-soft opacity-0 transition-all duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100">
        {logo.name}
      </span>
    </div>
  );
}

function Row({ items, speed }: { items: Logo[]; speed: number }) {
  const base = useMotionValue(0);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const factor = useRef(1);
  const paused = useRef(false);

  useAnimationFrame((_, delta) => {
    factor.current += ((paused.current ? 0 : 1) - factor.current) * Math.min(1, delta / 220);
    base.set(base.get() + speed * factor.current * (delta / 1000));
  });

  return (
    <div className="flex overflow-hidden" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <motion.div className="flex w-max gap-4 pr-4" style={{ x }}>
        {[...items, ...items].map((l, i) => (
          <Tile key={`${l.file}-${i}`} logo={l} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  const top = logos.slice(0, 6);
  const bottom = logos.slice(6);
  return (
    <section aria-label="Logos designed by Sanjida" className="relative overflow-hidden bg-cream py-20">
      <div className="mx-auto mb-10 flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Logofolio
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.02em]">
            Marks made for real businesses.
          </h2>
        </div>
        <a
          href="https://www.behance.net/gallery/252272239/Logo-Mark-Logo-Folio-2026"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2.5 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-blush-50"
        >
          <BehanceIcon className="h-4 w-4 text-[#1769ff] transition-colors group-hover:text-blush-50" />
          Full Logofolio
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="mask-fade-x space-y-4">
        <Row items={top} speed={-1.6} />
        <Row items={bottom} speed={1.6} />
      </div>
    </section>
  );
}

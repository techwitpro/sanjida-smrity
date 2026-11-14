"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { links, ratingBreakdown, reviews } from "../lib/data";
import { FiverrWordmark } from "./ui/BrandIcons";
import Odometer from "./ui/Odometer";
import { FadeUp } from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

type Review = (typeof reviews)[number];

const tints = ["#ffffff", "#fff7f8", "#fffaf5", "#fbf7fd", "#f8faf5"];
const VISIBLE = 3;
const SWIPE = 120;

function Stars({ value, className = "h-4 w-4" }: { value: number; className?: string }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`${className} ${s <= value ? "fill-[#ffb33e] text-[#ffb33e]" : "fill-ink/10 text-ink/10"}`} />
      ))}
    </span>
  );
}

function CardBody({ review, tint }: { review: Review; tint: string }) {
  return (
    <div
      className="flex h-full select-none flex-col justify-between rounded-[26px] border border-line p-7 shadow-[0_24px_50px_-36px_rgba(45,20,34,0.55)] sm:p-9"
      style={{ background: tint }}
    >
      <div>
        <div className="flex items-center justify-between">
          <Stars value={review.stars} />
          <Quote className="h-8 w-8 fill-blush-200 text-blush-200" />
        </div>
        <p className="mt-5 font-display text-[clamp(1.15rem,1.9vw,1.45rem)] leading-[1.45] tracking-[-0.01em] text-ink">{review.text}</p>
      </div>
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink/10 pt-5">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-blush-200 font-display text-lg uppercase italic text-ink">
            {review.name.charAt(0)}
          </span>
          <div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-ink">
              {review.name}
              {review.repeat && (
                <span className="rounded-full bg-ink/[0.06] px-2 py-0.5 text-[10px] font-medium text-ink-soft">Repeat client</span>
              )}
            </div>
            <div className="text-xs text-ink-soft">{review.country}</div>
          </div>
        </div>
        <div className="text-right text-xs leading-relaxed text-ink-soft">
          <div className="font-medium text-ink">{review.service}</div>
          <div>
            {review.price} · {review.duration}
          </div>
        </div>
      </div>
    </div>
  );
}

type ExitInfo = { dir: 1 | -1; mode: "next" | "prev" };

const exitVariants = {
  exit: ({ dir, mode }: ExitInfo) =>
    mode === "next"
      ? { x: dir * 640, opacity: 0, transition: { type: "spring" as const, stiffness: 150, damping: 22 } }
      : { opacity: 0, scale: 0.82, y: 60, transition: { duration: 0.3 } },
};

function DeckCard({
  review,
  tint,
  depth,
  enterFrom,
  onSwipe,
}: {
  review: Review;
  tint: string;
  depth: number;
  enterFrom: "back" | "left" | "right";
  onSwipe: (dir: 1 | -1) => void;
}) {
  const top = depth === 0;
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-320, 0, 320], [-14, 0, 14]);
  const shade = useTransform(x, [-200, 0, 200], [1, 0, 1]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const dist = info.offset.x;
    const vel = info.velocity.x;
    if (Math.abs(dist) > SWIPE || Math.abs(vel) > 700) {
      onSwipe(dist > 0 || vel > 700 ? 1 : -1);
    } else {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 32 });
    }
  };

  const initial =
    enterFrom === "back"
      ? { opacity: 0, scale: 0.86, y: 46, x: 0 }
      : { opacity: 0, x: enterFrom === "left" ? -460 : 460, scale: 1, y: 0 };

  return (
    <motion.div
      className={`absolute inset-0 ${top ? "cursor-grab touch-pan-y active:cursor-grabbing" : "pointer-events-none"}`}
      style={{ x, rotate, zIndex: VISIBLE - depth }}
      custom={{ dir: 1, mode: "next" } satisfies ExitInfo}
      variants={exitVariants}
      initial={initial}
      animate={{ opacity: 1, x: 0, scale: 1 - depth * 0.055, y: depth * 18 }}
      exit="exit"
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      drag={top ? "x" : false}
      dragElastic={0.9}
      dragMomentum={false}
      onDragEnd={top ? handleDragEnd : undefined}
      whileDrag={{ scale: 1.02 }}
    >
      <CardBody review={review} tint={tint} />
      {top && <motion.div className="pointer-events-none absolute inset-0 rounded-[26px] bg-blush-100/40" style={{ opacity: shade }} />}
    </motion.div>
  );
}

function Deck() {
  const n = reviews.length;
  const [index, setIndex] = useState(0);
  const [exitInfo, setExitInfo] = useState<ExitInfo>({ dir: 1, mode: "next" });
  const [enterFrom, setEnterFrom] = useState<"back" | "left" | "right">("back");
  const lock = useRef(false);
  const deckRef = useRef<HTMLDivElement>(null);

  const step = useCallback(
    (delta: 1 | -1, dir: 1 | -1) => {
      if (lock.current) return;
      lock.current = true;
      window.setTimeout(() => (lock.current = false), 280);
      setExitInfo({ dir, mode: delta === 1 ? "next" : "prev" });
      setEnterFrom(delta === 1 ? "back" : "left");
      setIndex((i) => (i + delta + n) % n);
    },
    [n],
  );

  const next = useCallback(() => step(1, 1), [step]);
  const prev = useCallback(() => step(-1, -1), [step]);

  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const visible = Array.from({ length: VISIBLE }, (_, d) => (index + d) % n);

  return (
    <div>
      <div
        ref={deckRef}
        tabIndex={0}
        aria-label="Client reviews. Use arrow keys to browse."
        className="relative h-[470px] outline-none sm:h-[400px]"
      >
        <AnimatePresence initial={false} custom={exitInfo}>
          {visible
            .map((ri, depth) => ({ ri, depth }))
            .reverse()
            .map(({ ri, depth }) => (
              <DeckCard
                key={ri}
                review={reviews[ri]}
                tint={tints[ri % tints.length]}
                depth={depth}
                enterFrom={depth === 0 ? enterFrom : "back"}
                onSwipe={(dir) => step(1, dir)}
              />
            ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 flex items-center justify-between">
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={prev}
            className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-blush-50"
            aria-label="Previous review"
          >
            <ArrowLeft className="h-4 w-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={next}
            className="grid h-12 w-12 place-items-center rounded-full bg-ink text-blush-50 transition-colors hover:bg-rose-600"
            aria-label="Next review"
          >
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden>
          {reviews.map((_, i) => (
            <motion.span
              key={i}
              className="h-1.5 rounded-full bg-ink"
              animate={{ width: i === index ? 20 : 6, opacity: i === index ? 1 : 0.18 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Report() {
  const total = ratingBreakdown.reduce((a, b) => a + b.count, 0);
  return (
    <div className="h-full rounded-[26px] bg-[#0d0c22] p-8 text-white sm:p-10">
      <div className="flex items-center gap-2.5 text-sm text-white/60">
        <FiverrWordmark className="h-4 text-white" /> reviews
      </div>
      <div className="mt-6 flex items-end gap-4">
        <div className="font-display text-[clamp(4.5rem,8vw,6.2rem)] leading-none tracking-tight">
          <Odometer value={4.8} decimals={1} />
        </div>
        <div className="pb-3">
          <Stars value={5} className="h-4 w-4" />
          <div className="mt-1 text-sm text-white/60">1,419 reviews</div>
        </div>
      </div>

      <div className="mt-10 space-y-3">
        {ratingBreakdown.map((r, i) => (
          <div key={r.stars} className="grid grid-cols-[52px_1fr_44px] items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-white/60">
              {r.stars} <Star className="h-3 w-3 fill-white/60 text-white/60" />
            </span>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-[#ffb33e]"
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(1.5, (r.count / total) * 100)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="text-right tabular-nums text-white/60">{r.count.toLocaleString("en-US")}</span>
          </div>
        ))}
      </div>

      <a
        href={links.fiverr}
        target="_blank"
        rel="noreferrer"
        className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm transition-colors hover:bg-white hover:text-[#0d0c22]"
      >
        Read all reviews
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Client reviews"
          title="Loved by clients in 74 countries."
          intro="Real reviews from recent Fiverr orders. Drag the top card away, or use the arrows."
        />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <FadeUp>
            <Report />
          </FadeUp>
          <FadeUp delay={0.1}>
            <Deck />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

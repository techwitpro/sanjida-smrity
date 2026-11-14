"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useSpring,
  type PanInfo,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  Ellipsis,
  Heart,
  Languages,
  Lock,
  MapPin,
  MessageCircle,
  RotateCw,
  Send,
  Star,
  Wallet,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { fiverrProfile, gigs, links, type Gig } from "../lib/data";
import { BehanceIcon, FiverrWordmark, InstagramIcon, TopRatedBadge } from "./ui/BrandIcons";
import { FadeUp } from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

/* ------------------------------------------------------------------ */
/* Shared card shell                                                   */
/* ------------------------------------------------------------------ */

function SourceFooter({ gig, source }: { gig: Gig; source: "instagram" | "behance" }) {
  const isIg = source === "instagram";
  return (
    <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
      <div className="flex items-center gap-2 text-[13px]">
        {isIg ? <InstagramIcon className="h-5 w-5" /> : <BehanceIcon className="h-5 w-5 text-[#1769ff]" />}
        <span className="font-semibold text-ink">{isIg ? "@smritys717" : "Behance case study"}</span>
      </div>
      <p className="mt-3 line-clamp-2 flex-1 text-[15px] leading-snug text-ink/85">{gig.title}</p>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5 text-[13px]">
        <span className="text-ink-soft">{isIg ? "Personal brand content" : "Techwitpro · 2026"}</span>
        <a href={gig.url} target="_blank" rel="noreferrer" className="group/link inline-flex items-center gap-1.5 font-semibold text-ink">
          {isIg ? "Instagram" : "View project"}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

function GigFooter({ gig }: { gig: Gig }) {
  return (
    <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
      <div className="flex items-center gap-2">
        <span className="relative h-7 w-7 overflow-hidden rounded-full">
          <Image src="/images/sanjida-avatar.jpg" alt="" fill sizes="28px" className="object-cover" />
        </span>
        <span className="text-[13px] font-semibold text-ink">Sanjida Smrity</span>
        <TopRatedBadge />
      </div>
      <p className="mt-3 line-clamp-2 flex-1 text-[15px] leading-snug text-ink/85">{gig.title}</p>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
        <span className="flex items-center gap-1 text-[13px]">
          <Star className="h-3.5 w-3.5 fill-ink text-ink" />
          {gig.rating ? (
            <>
              <span className="font-semibold">{gig.rating.value}</span>
              <span className="text-ink-soft">({gig.rating.count})</span>
            </>
          ) : (
            <>
              <span className="font-semibold">4.8</span>
              <span className="text-ink-soft">seller rating</span>
            </>
          )}
        </span>
        <a
          href={gig.url}
          target="_blank"
          rel="noreferrer"
          className="group/link inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink"
        >
          {gig.from ? (
            <>
              <span className="text-[11px] font-normal uppercase tracking-wide text-ink-soft">From</span> {gig.from}
            </>
          ) : (
            "View"
          )}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

function Card({
  gig,
  index,
  className = "",
  stage = "",
  source,
  children,
}: {
  gig: Gig;
  index: number;
  className?: string;
  stage?: string;
  source?: "instagram" | "behance";
  children: ReactNode;
}) {
  return (
    <FadeUp delay={(index % 3) * 0.06} className={`h-full ${className}`}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-paper transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[0_30px_60px_-38px_rgba(45,20,34,0.45)]">
        <div className={`relative h-[300px] overflow-hidden ${stage}`}>
          {children}
          <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink shadow-sm backdrop-blur">
            {gig.category}
          </span>
        </div>
        {source ? <SourceFooter gig={gig} source={source} /> : <GigFooter gig={gig} />}
      </article>
    </FadeUp>
  );
}

/* ------------------------------------------------------------------ */
/* Logo & identity: split-flap wall of her real Logofolio marks          */
/* ------------------------------------------------------------------ */

const logos = [
  "manytalks",
  "ecoshook",
  "solara",
  "chocobakery",
  "riso",
  "echoedge",
  "avera",
  "goodeats",
  "dare",
  "peakplume",
  "dabdri",
  "applymanager",
];

function FlipTile({ initial, tick, slot }: { initial: number; tick: number; slot: number }) {
  const idx = (initial + tick * 4) % logos.length;
  return (
    <div className="relative [perspective:700px]">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={idx}
          className="relative aspect-[400/314] overflow-hidden rounded-[10px] bg-[#ebe8e1] shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_10px_20px_-14px_rgba(45,20,34,0.35)] ring-1 ring-black/5"
          initial={{ rotateX: -90, opacity: 0.4 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0.4 }}
          transition={{ duration: 0.55, delay: slot * 0.07, ease: [0.65, 0, 0.35, 1] }}
          style={{ transformOrigin: "50% 50%" }}
        >
          <Image src={`/services/logo-${logos[idx]}.jpg`} alt={`${logos[idx]} logo by Sanjida`} fill sizes="200px" className="object-cover" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function LogoWall() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [tick, setTick] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setTick((t) => t + 1), hover ? 1400 : 3200);
    return () => window.clearInterval(id);
  }, [inView, hover]);

  return (
    <div
      ref={ref}
      className="absolute inset-0 grid grid-cols-4 content-center gap-2.5 bg-[#f4f1ea] p-5 pt-12"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7].map((slot) => (
        <FlipTile key={slot} initial={slot} tick={tick} slot={slot} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Planner: an open spread whose right page turns                       */
/* ------------------------------------------------------------------ */

const plannerPages = ["daily", "weekly", "monthly", "success", "dayplan"];
const pageSrc = (i: number) => `/services/planner-${plannerPages[((i % plannerPages.length) + plannerPages.length) % plannerPages.length]}.jpg`;

function PlannerSpread() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [spread, setSpread] = useState(0);
  const [turning, setTurning] = useState(false);

  const turn = () => {
    if (turning) return;
    setTurning(true);
  };

  useEffect(() => {
    if (!inView || turning) return;
    const id = window.setTimeout(turn, 3600);
    return () => window.clearTimeout(id);
  });

  const left = spread;
  const right = spread + 1;

  return (
    <div
      ref={ref}
      className="absolute inset-0 grid cursor-pointer place-items-center bg-[radial-gradient(120%_90%_at_50%_10%,#fff8f3,#f1e4dc)] pt-6"
      onClick={turn}
      onPointerEnter={turn}
      role="button"
      aria-label="Turn the planner page"
    >
      <div className="relative flex h-[218px] w-[312px] [perspective:1400px]">
        <div className="absolute -bottom-4 left-4 right-4 h-6 rounded-[50%] bg-ink/25 blur-xl" />
        <div className="relative h-full w-1/2 overflow-hidden rounded-l-[6px] bg-white shadow-[inset_-18px_0_22px_-18px_rgba(0,0,0,0.35)]">
          <Image src={pageSrc(left)} alt="Planner page" fill sizes="160px" className="object-cover" />
          <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/15 to-transparent" />
        </div>
        <div className="relative h-full w-1/2 overflow-hidden rounded-r-[6px] bg-white shadow-[inset_18px_0_22px_-18px_rgba(0,0,0,0.3)]">
          <Image src={pageSrc(turning ? right + 2 : right)} alt="Planner page" fill sizes="160px" className="object-cover" />
          <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/12 to-transparent" />
        </div>

        {turning && (
          <motion.div
            className="absolute left-1/2 top-0 h-full w-1/2 origin-left [transform-style:preserve-3d]"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: -180 }}
            transition={{ duration: 0.95, ease: [0.645, 0.045, 0.355, 1] }}
            onAnimationComplete={() => {
              setSpread((s) => s + 2);
              setTurning(false);
            }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-r-[6px] bg-white [backface-visibility:hidden]">
              <Image src={pageSrc(right)} alt="" fill sizes="160px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-white/20" />
            </div>
            <div className="absolute inset-0 overflow-hidden rounded-l-[6px] bg-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <Image src={pageSrc(right + 1)} alt="" fill sizes="160px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-l from-black/15 to-transparent" />
            </div>
          </motion.div>
        )}

        <div className="pointer-events-none absolute inset-y-2 left-1/2 z-10 flex -translate-x-1/2 flex-col justify-between">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-[7px] w-[18px] rounded-full bg-gradient-to-b from-[#d8d2cc] via-[#9b938c] to-[#6f6861] shadow-[0_1px_1px_rgba(0,0,0,0.3)]" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Book / KDP: hardcover journal that opens                             */
/* ------------------------------------------------------------------ */

function JournalBook() {
  const [open, setOpen] = useState(false);
  return (
    <button
      className="absolute inset-0 grid place-items-center bg-[radial-gradient(110%_80%_at_50%_0%,#f7f1fb,#e6dcef)] pt-6 [perspective:1600px]"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
      aria-label="Open the journal"
    >
      <motion.div
        className="relative h-[206px] w-[150px] [transform-style:preserve-3d]"
        animate={{ rotateY: open ? -14 : -26, rotateX: open ? 8 : 10, x: open ? 34 : 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
      >
        <div className="absolute -bottom-6 left-[-20%] h-8 w-[140%] rounded-[50%] bg-ink/30 blur-xl [transform:translateZ(-30px)]" />
        <div className="absolute inset-0 rounded-r-[4px] bg-[#cdbbdb] [transform:translateZ(-14px)]" />
        <div className="absolute right-0 top-[3px] h-[calc(100%-6px)] w-[26px] origin-right bg-[repeating-linear-gradient(90deg,#fdfcfb,#fdfcfb_1.5px,#e9e2dc_2.5px)] [transform:rotateY(90deg)_translateX(13px)]" />
        <div className="absolute left-0 top-0 h-full w-[28px] origin-left bg-gradient-to-r from-[#a88fbf] to-[#c2aed4] [transform:rotateY(-90deg)_translateX(-14px)]" />
        <div className="absolute inset-[3px_0_3px_0] overflow-hidden rounded-r-[3px] bg-white [transform:translateZ(11px)]">
          <Image src="/services/journal-log.jpg" alt="Anxiety Journal inside page" fill sizes="150px" className="object-cover" />
        </div>
        <motion.div
          className="absolute inset-0 origin-left [transform-style:preserve-3d]"
          style={{ translateZ: 14 }}
          animate={{ rotateY: open ? -132 : 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 15 }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-r-[4px] shadow-[inset_4px_0_6px_-2px_rgba(0,0,0,0.25)] [backface-visibility:hidden]">
            <Image src="/services/journal-cover.jpg" alt="Journal cover designed by Sanjida" fill sizes="150px" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.35)_0%,transparent_35%,transparent_70%,rgba(0,0,0,0.08)_100%)]" />
            <div className="absolute inset-y-0 left-[8px] w-[2px] bg-black/10" />
          </div>
          <div className="absolute inset-0 rounded-l-[4px] bg-[#efe6f5] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="absolute inset-3 rounded-sm border border-[#d9c9e6]" />
          </div>
        </motion.div>
      </motion.div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Website: browser window with the NuviàCare landing page              */
/* ------------------------------------------------------------------ */

function AutoScrollShot({ src, alt, speed, sizes, aspect }: { src: string; alt: string; speed: number; sizes: string; aspect: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const sy = useSpring(y, { stiffness: 60, damping: 20 });
  const dir = useRef(1);
  const hovering = useRef(false);
  const inView = useInView(frame, { margin: "-10% 0px" });

  useAnimationFrame((_, delta) => {
    const el = frame.current;
    if (!el || !inView) return;
    const max = el.clientWidth * aspect - el.clientHeight;
    if (max <= 0) return;
    const v = speed * (hovering.current ? 3.2 : 1) * (delta / 1000);
    let next = y.get() - dir.current * v;
    if (next < -max) {
      next = -max;
      dir.current = -1;
    } else if (next > 0) {
      next = 0;
      dir.current = 1;
    }
    y.set(next);
  });

  return (
    <div
      ref={frame}
      className="relative h-full w-full overflow-hidden bg-white"
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <motion.div style={{ y: sy }} className="absolute inset-x-0 top-0">
        <Image src={src} alt={alt} width={746} height={Math.round(746 * aspect)} sizes={sizes} className="h-auto w-full" />
      </motion.div>
    </div>
  );
}

function WebsiteVisual() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(160deg,#fbeee8,#f3dcd4)] px-6 pt-12">
      <div className="relative mx-auto h-full max-w-[560px]">
        <div className="absolute inset-x-0 top-0 bottom-[-12px] overflow-hidden rounded-t-[12px] bg-white shadow-[0_30px_60px_-30px_rgba(45,20,34,0.45)] ring-1 ring-black/5">
          <div className="flex h-9 items-center gap-3 border-b border-black/5 bg-[#f6f3f2] px-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center gap-1 text-ink-soft/60">
              <ChevronLeft className="h-3.5 w-3.5" />
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
            <div className="mx-auto flex h-6 max-w-[260px] flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 text-[11px] text-ink-soft ring-1 ring-black/5">
              <Lock className="h-3 w-3" />
              nuviacare.webflow.io
            </div>
            <RotateCw className="h-3.5 w-3.5 text-ink-soft/60" />
          </div>
          <div className="h-[calc(100%-36px)]">
            <AutoScrollShot src="/services/web-nuviacare.jpg" alt="NuviàCare website designed by Sanjida" speed={38} sizes="560px" aspect={1788 / 746} />
          </div>
        </div>

        <motion.div
          className="absolute -bottom-6 right-[-6px] z-10 h-[230px] w-[112px] rounded-[22px] bg-[#111] p-[5px] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)] sm:right-[-26px]"
          initial={{ y: 30, rotate: 6, opacity: 0 }}
          whileInView={{ y: 0, rotate: 4, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.3 }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[18px]">
            <span className="absolute left-1/2 top-1.5 z-10 h-[10px] w-[34px] -translate-x-1/2 rounded-full bg-black" />
            <AutoScrollShot src="/services/web-nuviacare-mobile.jpg" alt="NuviàCare mobile view" speed={16} sizes="112px" aspect={678 / 322} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Social: a real Instagram post frame with her carousel designs        */
/* ------------------------------------------------------------------ */

const socialPosts = [1, 2, 3, 4, 5];

function InstagramPost() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [burst, setBurst] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + socialPosts.length) % socialPosts.length);
  };

  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => go(1), 3400);
    return () => window.clearTimeout(id);
  }, [i, inView]);

  const like = () => {
    setLiked(true);
    setBurst((b) => b + 1);
  };

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center bg-[linear-gradient(160deg,#fdf0f3,#f6dfe6)] pt-8">
      <div className="w-[152px] overflow-hidden rounded-[12px] bg-white shadow-[0_18px_40px_-26px_rgba(45,20,34,0.5)] ring-1 ring-black/5">
        <div className="flex items-center gap-2 px-2.5 py-2">
          <span className="rounded-full bg-[conic-gradient(#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)] p-[1.5px]">
            <span className="relative block h-6 w-6 overflow-hidden rounded-full border-2 border-white">
              <Image src="/images/sanjida-avatar.jpg" alt="" fill sizes="24px" className="object-cover" />
            </span>
          </span>
          <span className="text-[11px] font-semibold">smritys717</span>
          <Ellipsis className="ml-auto h-4 w-4 text-ink" />
        </div>
        <motion.div
          className="relative aspect-[4/5] cursor-grab overflow-hidden bg-blush-50 active:cursor-grabbing"
          onDoubleClick={like}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info: PanInfo) => {
            if (info.offset.x < -40) go(1);
            else if (info.offset.x > 40) go(-1);
          }}
        >
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              className="absolute inset-0"
              variants={{
                enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%" }),
                center: { x: "0%" },
                exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%" }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <Image src={`/services/social-${socialPosts[i]}.jpg`} alt="Instagram post designed by Sanjida" fill sizes="152px" className="pointer-events-none object-cover" draggable={false} />
            </motion.div>
          </AnimatePresence>
          <AnimatePresence>
            {burst > 0 && (
              <motion.span
                key={burst}
                className="pointer-events-none absolute inset-0 grid place-items-center"
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0.3, 1.15, 1, 1.1] }}
                transition={{ duration: 0.9, times: [0, 0.25, 0.7, 1] }}
              >
                <Heart className="h-16 w-16 fill-white text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)]" />
              </motion.span>
            )}
          </AnimatePresence>
          <span className="absolute right-2 top-2 rounded-full bg-black/55 px-1.5 py-0.5 text-[9px] font-medium text-white">
            {i + 1}/{socialPosts.length}
          </span>
        </motion.div>
        <div className="flex items-center gap-3 px-2.5 py-2">
          <motion.button whileTap={{ scale: 0.75 }} onClick={() => (liked ? setLiked(false) : like())} aria-label="Like">
            <Heart className={`h-[18px] w-[18px] transition-colors ${liked ? "fill-[#ff3040] text-[#ff3040]" : "text-ink"}`} />
          </motion.button>
          <MessageCircle className="h-[18px] w-[18px] -scale-x-100 text-ink" />
          <Send className="h-[17px] w-[17px] text-ink" />
          <div className="mx-auto flex gap-1">
            {socialPosts.map((_, k) => (
              <span key={k} className={`h-1 w-1 rounded-full transition-colors ${k === i ? "bg-[#0095f6]" : "bg-ink/20"}`} />
            ))}
          </div>
          <motion.button whileTap={{ scale: 0.75 }} onClick={() => setSaved((s) => !s)} aria-label="Save">
            <Bookmark className={`h-[18px] w-[18px] ${saved ? "fill-ink text-ink" : "text-ink"}`} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Packaging: Recola flavour switcher                                   */
/* ------------------------------------------------------------------ */

const flavours = [
  { name: "Orange", color: "#e65514", x: 24, y: 43 },
  { name: "Grape", color: "#7312c3", x: 52, y: 22 },
  { name: "Pineapple", color: "#e9c11f", x: 77, y: 31 },
  { name: "Lime", color: "#8fbf1d", x: 54, y: 72 },
  { name: "Strawberry", color: "#e5243b", x: 82, y: 63 },
  { name: "Black", color: "#2e292f", x: 15, y: 80 },
];

function RecolaVisual() {
  const [f, setF] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || !auto) return;
    const id = window.setTimeout(() => setF((v) => (v === null ? 0 : (v + 1) % flavours.length)), 2600);
    return () => window.clearTimeout(id);
  }, [f, inView, auto]);

  const active = f === null ? null : flavours[f];

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" onPointerEnter={() => setAuto(false)} onPointerLeave={() => setAuto(true)}>
      <motion.div className="absolute inset-0" animate={{ backgroundColor: active?.color ?? "#f39a8c" }} transition={{ duration: 0.6 }} />
      <div className="absolute inset-x-0 top-1/2 aspect-[900/1281] -translate-y-1/2">
        <motion.div
          className="absolute inset-0"
          animate={{
            scale: active ? 2.1 : 1,
            x: active ? `${(50 - active.x) * 2.1}%` : "0%",
            y: active ? `${(50 - active.y) * 2.1 - 4}%` : "0%",
          }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
        >
          <Image src="/services/recola-lineup.jpg" alt="Recola cans designed by Sanjida" fill sizes="400px" className="object-cover" />
        </motion.div>
      </div>
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 py-1.5 pl-1.5 pr-3 shadow-lg backdrop-blur">
        <div className="flex gap-1">
          {flavours.map((fl, k) => (
            <motion.button
              key={fl.name}
              onClick={() => setF(k === f ? null : k)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className="relative grid h-6 w-6 place-items-center rounded-full"
              aria-label={`${fl.name} flavour`}
              aria-pressed={k === f}
            >
              {k === f && <motion.span layoutId="flavour-ring" className="absolute inset-0 rounded-full ring-2 ring-ink" transition={{ type: "spring", stiffness: 500, damping: 30 }} />}
              <span className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: fl.color }} />
            </motion.button>
          ))}
        </div>
        <span className="w-[68px] text-[11px] font-semibold text-ink">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={active?.name ?? "all"}
              className="block"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {active?.name ?? "All flavours"}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fiverr seller card                                                   */
/* ------------------------------------------------------------------ */

function FiverrSellerCard() {
  return (
    <FadeUp delay={0.12} className="h-full">
      <article className="flex h-full flex-col justify-between rounded-[22px] bg-[#0d0c22] p-6 text-white">
        <div>
          <div className="flex items-center justify-between">
            <FiverrWordmark className="h-[22px] text-white" />
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px]">
              <MapPin className="h-3 w-3" /> Bangladesh
            </span>
          </div>
          <div className="mt-7 flex items-center gap-3.5">
            <span className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-[#1dbf73]/70 ring-offset-2 ring-offset-[#0d0c22]">
              <Image src="/images/sanjida-avatar.jpg" alt="Sanjida Smrity" fill sizes="64px" className="object-cover" />
            </span>
            <div>
              <div className="text-lg font-semibold">Sanjida Smrity</div>
              <div className="mt-1 flex items-center gap-2 text-sm">
                <Star className="h-3.5 w-3.5 fill-white" />
                <span className="font-semibold">{fiverrProfile.rating}</span>
                <span className="text-white/55">({fiverrProfile.reviews})</span>
                <TopRatedBadge />
              </div>
            </div>
          </div>
          <p className="mt-4 text-[15px] text-white/75">“{fiverrProfile.tagline}”</p>
          <dl className="mt-6 space-y-2.5 text-[13px]">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <dt className="flex items-center gap-2 text-white/55">
                <Clock className="h-3.5 w-3.5" /> Avg. response time
              </dt>
              <dd>{fiverrProfile.response}</dd>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <dt className="flex items-center gap-2 text-white/55">
                <Wallet className="h-3.5 w-3.5" /> Hourly rate
              </dt>
              <dd>{fiverrProfile.hourly}/hour</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5">
              <dt className="flex shrink-0 items-center gap-2 text-white/55">
                <Languages className="h-3.5 w-3.5" /> Languages
              </dt>
              <dd className="text-right">{fiverrProfile.languages}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-6 flex gap-2">
          <a
            href={links.fiverr}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-lg bg-[#1dbf73] py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#19a463]"
          >
            Contact me
          </a>
          <a
            href={links.fiverr}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/20 px-4 py-3 text-sm transition-colors hover:bg-white hover:text-[#0d0c22]"
          >
            See gigs
          </a>
        </div>
      </article>
    </FadeUp>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Services on Fiverr"
          title="What clients hire me for."
          intro="Real gigs, real work. Each card shows pieces from my portfolio. Flip, turn, scroll and swipe through them."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card gig={gigs.identity} index={0} className="md:col-span-2">
            <LogoWall />
          </Card>
          <Card gig={gigs.planner} index={1}>
            <PlannerSpread />
          </Card>
          <Card gig={gigs.book} index={2}>
            <JournalBook />
          </Card>
          <Card gig={gigs.ui} index={3} className="md:col-span-2">
            <WebsiteVisual />
          </Card>
          <Card gig={gigs.social} index={4} source="instagram">
            <InstagramPost />
          </Card>
          <Card gig={gigs.packaging} index={5} source="behance">
            <RecolaVisual />
          </Card>
          <FiverrSellerCard />
        </div>
      </div>
    </section>
  );
}

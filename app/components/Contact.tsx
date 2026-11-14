"use client";

import { motion, motionValue, useMotionTemplate, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { links } from "../lib/data";
import { BehanceIcon, FiverrIcon, InstagramIcon, LinkedInIcon } from "./ui/BrandIcons";
import { scrollToTarget } from "./SmoothScroll";
import Magnetic from "./ui/Magnetic";
import { RevealWords } from "./ui/Reveal";

const WORD = "Sanjida Smrity";

function Letter({ ch, weight, lift }: { ch: string; weight: MotionValue<number>; lift: MotionValue<number> }) {
  const w = useSpring(weight, { stiffness: 180, damping: 20 });
  const y = useSpring(lift, { stiffness: 180, damping: 20 });
  const settings = useMotionTemplate`"wght" ${w}, "SOFT" 100, "opsz" 144`;
  return (
    <motion.span className="inline-block" style={{ fontVariationSettings: settings, y }}>
      {ch === " " ? "\u00A0" : ch}
    </motion.span>
  );
}

function ReactiveWordmark() {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const [values] = useState(() => WORD.split("").map(() => ({ weight: motionValue(300), lift: motionValue(0) })));

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    letters.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const t = Math.max(0, 1 - d / 320);
      values[i].weight.set(300 + t * 600);
      values[i].lift.set(-t * 18);
    });
  };
  const onLeave = () =>
    values.forEach((v) => {
      v.weight.set(300);
      v.lift.set(0);
    });

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="select-none whitespace-nowrap text-center font-display text-[min(16cqw,15rem)] leading-[1] tracking-[-0.045em] text-blush-100"
      aria-label={WORD}
    >
      {WORD.split("").map((ch, i) => (
        <span key={i} ref={(el) => void (letters.current[i] = el)} aria-hidden className={i > 7 ? "italic text-rose-300" : ""}>
          <Letter ch={ch} weight={values[i].weight} lift={values[i].lift} />
        </span>
      ))}
    </div>
  );
}

const noopSubscribe = () => () => {};

function Year() {
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year ?? ""}</>;
}

export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start start"] });
  const radius = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  const socials = [
    { label: "Fiverr", href: links.fiverr, note: "Top Rated · 4.8", Icon: FiverrIcon, color: "#1dbf73" },
    { label: "Behance", href: links.behance, note: "Case studies", Icon: BehanceIcon, color: "#1769ff" },
    { label: "LinkedIn", href: links.linkedin, note: "Say hello", Icon: LinkedInIcon, color: "#0a66c2" },
    { label: "Instagram", href: links.instagram, note: "@smritys717", Icon: InstagramIcon, color: "#ff0069" },
  ];

  return (
    <motion.footer
      ref={section}
      id="contact"
      style={{ borderTopLeftRadius: radius, borderTopRightRadius: radius, scale }}
      className="relative origin-bottom overflow-hidden bg-ink text-blush-50"
    >
      <div className="pointer-events-none absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(217,102,138,0.35),transparent_65%)]" />
      <div className="pointer-events-none absolute -bottom-60 right-0 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(248,205,184,0.18),transparent_65%)]" />

      <div className="relative mx-auto max-w-[1240px] px-5 pb-10 pt-28 sm:px-8 sm:pt-36">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <RevealWords
              as="h2"
              text="Let's make something lovely together."
              className="font-display text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.95] tracking-[-0.035em]"
            />
          </div>
          <div className="flex lg:justify-end">
            <Magnetic strength={0.45}>
              <a
                href={links.fiverr}
                target="_blank"
                rel="noreferrer"
                className="group relative grid aspect-square w-[200px] place-items-center overflow-hidden rounded-full bg-rose-500 text-center sm:w-[230px]"
              >
                <span className="absolute inset-0 scale-0 rounded-full bg-blush-100 transition-transform duration-700 ease-out-soft group-hover:scale-100" />
                <span className="relative font-display text-3xl italic leading-tight transition-colors duration-500 group-hover:text-ink">
                  Start a
                  <br />
                  project
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-24 grid border-t border-blush-50/10 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              style={{ ["--brand" as string]: s.color }}
              className="group relative flex items-center justify-between overflow-hidden border-b border-blush-50/10 px-1 py-6 sm:border-r sm:px-5 sm:last:border-r-0"
            >
              <span className="absolute inset-0 translate-y-full bg-blush-50/[0.06] transition-transform duration-500 ease-out-soft group-hover:translate-y-0" />
              <span className="relative flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blush-50/[0.07] transition-colors duration-500 group-hover:bg-blush-50">
                  <s.Icon
                    className={`${s.label === "Fiverr" ? "h-auto w-8" : "h-5 w-5"} text-blush-50 transition-colors duration-500 group-hover:text-[var(--brand)]`}
                  />
                </span>
                <span>
                  <span className="block font-display text-2xl">{s.label}</span>
                  <span className="block text-xs text-blush-200/60">{s.note}</span>
                </span>
              </span>
              <span className="relative h-5 w-5 overflow-hidden">
                <ArrowUpRight className="absolute h-5 w-5 transition-transform duration-500 ease-out-soft group-hover:-translate-y-full group-hover:translate-x-full" />
                <ArrowUpRight className="absolute h-5 w-5 -translate-x-full translate-y-full text-rose-300 transition-transform duration-500 ease-out-soft group-hover:translate-x-0 group-hover:translate-y-0" />
              </span>
            </a>
          ))}
        </div>

        <div className="@container mt-20 pb-[0.12em] pt-6">
          <ReactiveWordmark />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 text-xs text-blush-200/60 sm:flex-row sm:items-center">
          <span>
            © <Year /> Sanjida Smrity · Co-founder &amp; VP, Techwitpro
          </span>
          <button onClick={() => scrollToTarget(0)} className="group flex items-center gap-2 hover:text-blush-50">
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-blush-50/20 transition-transform duration-500 group-hover:-translate-y-1"><ArrowUp className="h-3.5 w-3.5" /></span>
          </button>
        </div>
      </div>
    </motion.footer>
  );
}

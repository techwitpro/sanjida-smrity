"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, Sparkles, Star } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { links } from "../lib/data";
import { FiverrWordmark } from "./ui/BrandIcons";
import { useIntroDone } from "./intro-state";
import { scrollToTarget } from "./SmoothScroll";
import Magnetic from "./ui/Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay, ready }: { children: ReactNode; delay: number; ready: boolean }) {
  return (
    <span className="-my-[0.14em] -mr-[0.1em] block overflow-hidden py-[0.14em] pr-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={ready ? { y: "0%" } : undefined}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function RotatingBadge() {
  const text = "Branding • UI/UX • Planners • ";
  return (
    <div className="relative grid h-28 w-28 place-items-center rounded-full bg-ink text-blush-50 shadow-[0_20px_40px_-20px_rgba(45,20,34,0.6)]">
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id="badge-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text fontSize="9" fill="currentColor" style={{ textTransform: "uppercase" }}>
          <textPath href="#badge-circle" textLength="236" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </motion.svg>
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-rose-400">
        <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const ready = useIntroDone();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 70, damping: 20 });
  const smy = useSpring(my, { stiffness: 70, damping: 20 });
  const portraitX = useTransform(smx, (v) => v * 14);
  const portraitY = useTransform(smy, (v) => v * 8);
  const archX = useTransform(smx, (v) => v * -8);
  const archY = useTransform(smy, (v) => v * -6);
  return (
    <section
      ref={section}
      className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:min-h-[100svh] lg:pb-10"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[20%] -top-[30%] h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(circle,#fae0e5_0%,rgba(250,224,229,0)_62%)]" />
        <div className="absolute -bottom-[40%] -left-[25%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,#fdeee6_0%,rgba(253,238,230,0)_62%)]" />
      </div>

      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-8">
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <motion.a
            href={links.fiverr}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease }}
            className="group mb-9 inline-flex items-center gap-3 rounded-full border border-line bg-paper/80 py-2 pl-2 pr-4 text-[13px] text-ink-soft backdrop-blur transition-colors hover:border-ink/20"
          >
            <FiverrWordmark className="ml-2 h-[14px] text-ink" />
            <span className="h-3 w-px bg-ink/15" />
            <span className="font-medium text-ink">Top Rated Seller</span>
            <span className="h-3 w-px bg-ink/15" />
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-[#ffb33e] text-[#ffb33e]" />
              <span className="font-medium text-ink">4.8</span> from 1,419 reviews
            </span>
          </motion.a>

          <h1 className="font-display text-[clamp(2.7rem,5.1vw,5.2rem)] leading-[0.98] tracking-[-0.035em] text-ink">
            <Line ready={ready} delay={0.05}>
              Designed in Dhaka,
            </Line>
            <Line ready={ready} delay={0.14}>
              <span className="font-display-wonk relative inline-block italic text-rose-600">
                loved
                <motion.svg viewBox="0 0 220 40" className="absolute -bottom-[0.1em] left-[-4%] h-[0.3em] w-[108%] overflow-visible" aria-hidden>
                  <motion.path
                    d="M4 26 C 50 8, 110 6, 216 18"
                    fill="none"
                    stroke="#efaebd"
                    strokeWidth="9"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={ready ? { pathLength: 1 } : undefined}
                    transition={{ duration: 0.9, delay: 1, ease: "easeInOut" }}
                  />
                </motion.svg>
              </span>{" "}
              in 74 countries.
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, delay: 0.4, ease }}
            className="mt-8 max-w-[500px] text-[18px] leading-relaxed text-ink-soft"
          >
            I&apos;m Sanjida Smrity, brand and UI/UX designer and co-founder of Techwitpro. Logos, brand kits,
            planners, book covers and Figma websites: 2,320+ projects delivered, mostly for small businesses that
            keep coming back.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <button
                onClick={() => scrollToTarget("#work")}
                className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-ink py-2 pl-6 pr-2 text-[15px] text-blush-50"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-rose-600 transition-transform duration-500 ease-out-soft group-hover:scale-y-100" />
                <span className="relative">See the work</span>
                <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-blush-100 text-ink">
                  <ArrowDown className="h-4 w-4 transition-transform duration-500 ease-out-soft group-hover:translate-y-10" />
                  <ArrowDown className="absolute h-4 w-4 -translate-y-10 transition-transform duration-500 ease-out-soft group-hover:translate-y-0" />
                </span>
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={links.fiverr}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2.5 rounded-full border border-ink/15 px-6 py-[15px] text-[15px] transition-colors hover:border-[#1dbf73] hover:bg-[#1dbf73] hover:text-white"
              >
                Order on
                <FiverrWordmark className="h-[15px] text-ink transition-colors group-hover:text-white" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div ref={stage} style={{ y: stageY }} className="relative mx-auto w-full max-w-[460px]">
          <div className="relative aspect-[4/5]">
            <motion.div
              className="absolute inset-0 overflow-hidden rounded-t-full rounded-b-[40px] bg-[linear-gradient(170deg,#f8d6de_0%,#efaebd_55%,#d9668a_120%)]"
              style={{ x: archX, y: archY }}
              initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 40px 40px)" }}
              animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 999px 999px 40px 40px)" } : undefined}
              transition={{ duration: 1.3, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.svg
                viewBox="0 0 400 400"
                className="absolute left-1/2 top-[18%] w-[130%] -translate-x-1/2 opacity-50"
                animate={{ rotate: 360 }}
                transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                aria-hidden
              >
                {[80, 120, 160, 196].map((r) => (
                  <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="white" strokeWidth="0.8" strokeDasharray={r === 160 ? "2 6" : undefined} />
                ))}
              </motion.svg>
            </motion.div>

            <motion.div
              className="absolute inset-0"
              style={{ clipPath: "inset(-25% 0% 0% 0% round 0 0 40px 40px)" }}
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : undefined}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <motion.div
                className="absolute bottom-0 left-[-17.5%] w-[135%]"
                initial={{ y: 120, opacity: 0, filter: "blur(10px)" }}
                animate={ready ? { y: 0, opacity: 1, filter: "blur(0px)" } : undefined}
                transition={{ duration: 1.4, delay: 0.55, ease }}
              >
                <motion.div className="origin-bottom" style={{ x: portraitX, y: portraitY, scale: portraitScale }}>
                <Image
                  src="/images/sanjida-cutout.png"
                  alt="Sanjida Smrity"
                  width={1000}
                  height={725}
                  preload
                  sizes="(max-width: 1024px) 120vw, 620px"
                  className="h-auto w-full"
                />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              drag
              dragConstraints={stage}
              dragElastic={0.2}
              whileDrag={{ scale: 1.08 }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={ready ? { opacity: 1, scale: 1 } : undefined}
              transition={{ type: "spring", stiffness: 220, damping: 16, delay: 1.2 }}
              className="absolute -left-4 top-[30%] z-10 cursor-grab touch-none active:cursor-grabbing sm:-left-10"
            >
              <div className="flex items-center gap-3 rounded-2xl bg-white/90 py-2.5 pl-2.5 pr-4 shadow-[0_20px_40px_-20px_rgba(154,54,89,0.55)] backdrop-blur">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-blush-50">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium leading-tight text-ink">
                  Co-founder &amp; VP
                  <span className="block text-xs font-normal text-ink-soft">Techwitpro</span>
                </span>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-3 bottom-[14%] z-10 sm:-right-8"
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
              transition={{ type: "spring", stiffness: 200, damping: 16, delay: 1.35 }}
            >
              <RotatingBadge />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

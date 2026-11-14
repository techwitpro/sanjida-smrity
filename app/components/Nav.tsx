"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { links } from "../lib/data";
import { useIntroDone } from "./intro-state";
import { scrollToTarget, setScrollLocked } from "./SmoothScroll";
import Magnetic from "./ui/Magnetic";

const items = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
];

export default function Nav() {
  const ready = useIntroDone();
  const [hover, setHover] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    if (v < 300) setActive(null);
    setHidden(v > prev && v > 500 && !open);
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    setScrollLocked(open);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToTarget(`#${id}`);
  };

  const highlighted = hover ?? active;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-4"
        initial={{ y: -120 }}
        animate={{ y: !ready ? -120 : hidden ? -110 : 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 22 }}
      >
        <nav
          className={`flex w-full max-w-[1240px] items-center justify-between gap-3 rounded-full border px-2 py-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
            scrolled || open
              ? "border-white/60 bg-paper/70 shadow-[0_10px_40px_-18px_rgba(154,54,89,0.35)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <button
            onClick={() => scrollToTarget(0)}
            className="group flex items-center gap-2.5 rounded-full py-1 pl-1.5 pr-3"
            aria-label="Back to top"
          >
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-ink font-display text-lg italic text-blush-50">
              <span className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-8">S</span>
              <span className="absolute translate-y-8 text-rose-300 transition-transform duration-500 ease-out-soft group-hover:translate-y-0">
                ♡
              </span>
            </span>
            <span className="whitespace-nowrap font-display text-[1.05rem] leading-none tracking-tight">
              Sanjida <span className="italic text-rose-600">Smrity</span>
            </span>
          </button>

          <ul className="hidden items-center md:flex" onPointerLeave={() => setHover(null)}>
            {items.map((it) => (
              <li key={it.id}>
                <button
                  onClick={() => go(it.id)}
                  onPointerEnter={() => setHover(it.id)}
                  className="relative rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {highlighted === it.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-blush-100"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className={`relative ${active === it.id ? "text-ink" : ""}`}>{it.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.25} className="hidden sm:inline-block">
              <a
                href={links.fiverr}
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-ink px-5 py-2.5 text-sm text-blush-50"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-rose-500 transition-transform duration-500 ease-out-soft group-hover:translate-y-0" />
                <span className="relative">Let&apos;s talk</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform duration-500 ease-out-soft group-hover:rotate-45" />
              </a>
            </Magnetic>
            <button
              className="relative grid h-11 w-11 place-items-center rounded-full bg-ink md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <motion.span
                className="absolute h-[1.5px] w-4 bg-blush-50"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }}
              />
              <motion.span
                className="absolute h-[1.5px] w-4 bg-blush-50"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-blush-50 px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 42px) 38px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 42px) 38px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 42px) 38px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {items.map((it, i) => (
                <li key={it.id} className="overflow-hidden">
                  <motion.button
                    onClick={() => go(it.id)}
                    className="flex w-full items-baseline justify-between border-b border-line py-3 font-display text-5xl"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {it.label}
                    <ArrowRight className="h-5 w-5 text-rose-500" />
                  </motion.button>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="flex flex-wrap gap-2 text-sm"
            >
              {(["fiverr", "behance", "linkedin", "instagram"] as const).map((k) => (
                <a key={k} href={links[k]} target="_blank" rel="noreferrer" className="rounded-full border border-ink/15 px-4 py-2 capitalize">
                  {k}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

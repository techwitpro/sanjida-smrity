"use client";

import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { links, projects, type Project } from "../lib/data";
import { BehanceIcon } from "./ui/BrandIcons";
import Magnetic from "./ui/Magnetic";
import { FadeUp, RevealWords } from "./ui/Reveal";
import { useMediaQuery } from "./ui/useMediaQuery";

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group block w-[82vw] shrink-0 snap-center md:w-[58vw] lg:w-[min(44vw,600px)]"
    >
        <div className="relative aspect-[808/632] overflow-hidden rounded-[28px] bg-blush-100">
          <Image
            src={project.image}
            alt={`${project.title}: ${project.brand}`}
            fill
            sizes="(max-width: 768px) 82vw, (max-width: 1024px) 58vw, 600px"
            className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.06]"
          />
          <span className="absolute bottom-4 left-4 flex translate-y-3 items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm text-ink opacity-0 shadow-lg transition-all duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100">
            {project.url.includes("dribbble.com") ? "View on Dribbble" : "View on Behance"} <ArrowUpRight className="h-4 w-4 text-rose-600" />
          </span>
        </div>
      <div className="mt-5 px-1">
        <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-none tracking-tight">{project.title}</h3>
        <p className="mt-2 text-[15px] text-ink-soft">
          {project.type} · {project.industry}
        </p>
      </div>
    </a>
  );
}

function IntroPanel() {
  return (
    <div className="flex w-[82vw] shrink-0 flex-col justify-center md:w-[40vw] lg:w-[min(32vw,420px)] md:pr-6">
      <FadeUp className="mb-5 flex items-center gap-2 text-sm text-ink-soft">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
        Selected work
      </FadeUp>
      <RevealWords
        as="h2"
        text="Brands with a point of view."
        className="font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1] tracking-[-0.03em]"
      />
      <FadeUp delay={0.15} className="mt-6 max-w-[340px] text-[17px] leading-relaxed text-ink-soft">
        Identity systems, packaging and websites for brands in beauty, tech, food and more.
      </FadeUp>
      <FadeUp delay={0.25}>
        <a
          href={links.behance}
          target="_blank"
          rel="noreferrer"
          className="group mt-8 inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[15px] transition-colors hover:border-ink"
        >
          All projects on Behance
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
        </a>
      </FadeUp>
    </div>
  );
}

function EndPanel() {
  return (
    <div className="flex w-[60vw] shrink-0 items-center justify-center md:w-[32vw] lg:w-[min(26vw,360px)]">
      <Magnetic strength={0.4}>
        <a
          href={links.behance}
          target="_blank"
          rel="noreferrer"
          className="group relative grid aspect-square w-[200px] place-items-center overflow-hidden rounded-full bg-ink text-center text-blush-50"
        >
          <span className="absolute inset-0 scale-0 rounded-full bg-rose-500 transition-transform duration-700 ease-out-soft group-hover:scale-100" />
          <span className="relative flex flex-col items-center gap-3">
            <BehanceIcon className="h-6 w-auto" />
            <span className="font-display text-2xl italic leading-tight">More work</span>
          </span>
        </a>
      </Magnetic>
    </div>
  );
}

function PinnedGallery() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);
  const [height, setHeight] = useState<number | null>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const d = Math.max(0, el.scrollWidth - window.innerWidth);
      distance.set(d);
      setHeight(window.innerHeight + d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distance], ([p, d]: number[]) => -p * d);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(projects.length - 1, Math.max(0, Math.floor(v * projects.length))));
  });

  return (
    <section id="work" ref={section} className="relative" style={{ height: height ?? "500vh" }}>
      <div
        className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden transition-[background-color] duration-1000"
        style={{ backgroundColor: `color-mix(in oklab, ${projects[active].tint} 8%, #fff6f4)` }}
      >
        <motion.div
          ref={track}
          className="flex w-max items-center gap-8 pl-[max(1.25rem,calc((100vw-1240px)/2+2rem))] pr-[6vw] lg:gap-10"
          style={{ x }}
        >
          <IntroPanel />
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
          <EndPanel />
        </motion.div>

        <div className="absolute inset-x-0 bottom-8 mx-auto max-w-[1240px] px-8">
          <div className="relative h-[2px] overflow-hidden rounded-full bg-ink/10">
            <motion.div className="absolute inset-0 origin-left rounded-full bg-ink" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Work() {
  const pinned = useMediaQuery("(min-width: 768px)", true);

  if (pinned) return <PinnedGallery />;

  return (
    <section id="work" className="relative py-24">
      <div className="px-5 sm:px-8">
        <IntroPanel />
      </div>
      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}

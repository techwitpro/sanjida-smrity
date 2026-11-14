"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  Bookmark,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  CreditCard,
  Download,
  Ellipsis,
  FileText,
  Frame,
  Globe,
  Hand,
  Heart,
  Image as ImageIcon,
  Mail,
  MessageCircle,
  MousePointer2,
  PenTool,
  Play,
  Send,
  Shuffle,
  Smartphone,
  Type,
} from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { FigmaLogo } from "./ui/BrandIcons";
import { FadeUp } from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

const palettes = [
  { name: "Rosewater", primary: "#c8577c", accent: "#f4c6d2", bg: "#fbeef1", ink: "#3a1626" },
  { name: "Mauve dusk", primary: "#7f4f7a", accent: "#e3c7dd", bg: "#f3ebf2", ink: "#2a1630" },
  { name: "Terracotta", primary: "#c0613f", accent: "#f2cdb3", bg: "#fbf1ea", ink: "#3b1d14" },
  { name: "Sage", primary: "#5f7f5c", accent: "#d9e3cf", bg: "#f1f4ec", ink: "#1f2a1d" },
  { name: "Midnight", primary: "#1f2340", accent: "#e8b9c6", bg: "#f4f1f6", ink: "#14162a" },
];

const typeStyles = [
  { key: "editorial", label: "Editorial", font: "Fraunces", className: "font-display italic tracking-tight" },
  { key: "modern", label: "Modern", font: "Geist", className: "font-sans font-semibold tracking-[-0.04em]" },
  { key: "hand", label: "Handmade", font: "Caveat", className: "font-hand font-bold" },
] as const;

const marks = ["arch", "bloom", "spark", "seal"] as const;
type Mark = (typeof marks)[number];

const frames = [
  { id: "logo", label: "Logo", size: "SVG · vector", icon: Frame },
  { id: "card", label: "Business card", size: "3.5 × 2 in", icon: CreditCard },
  { id: "post", label: "Instagram post", size: "1080 × 1350", icon: ImageIcon },
  { id: "app", label: "App icon", size: "1024 × 1024", icon: Smartphone },
  { id: "letter", label: "Letterhead", size: "A4", icon: FileText },
] as const;
type FrameId = (typeof frames)[number]["id"];

const paper =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23p)'/></svg>\")";

function MarkShape({ mark, color, accent, initial, className = "h-full w-full" }: { mark: Mark; color: string; accent: string; initial: string; className?: string }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.svg
        key={mark}
        viewBox="0 0 100 100"
        className={className}
        initial={{ scale: 0.4, rotate: -60, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0.4, rotate: 60, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {mark === "arch" && (
          <>
            <motion.path animate={{ fill: color }} d="M20 92V50a30 30 0 0 1 60 0v42Z" />
            <motion.path animate={{ stroke: accent }} d="M34 92V52a16 16 0 0 1 32 0v40" fill="none" strokeWidth="6" />
          </>
        )}
        {mark === "bloom" && (
          <g transform="translate(50 50)">
            {[0, 72, 144, 216, 288].map((r) => (
              <motion.ellipse key={r} animate={{ fill: color }} cx="0" cy="-21" rx="13" ry="22" transform={`rotate(${r})`} />
            ))}
            <motion.circle animate={{ fill: accent }} r="10" />
          </g>
        )}
        {mark === "spark" && (
          <>
            <motion.path animate={{ fill: color }} d="M50 6c2.4 23 20.6 41.2 44 44-23.4 2.8-41.6 21-44 44-2.4-23-20.6-41.2-44-44C29.4 47.2 47.6 29 50 6Z" />
            <motion.circle animate={{ fill: color }} cx="82" cy="18" r="6" />
          </>
        )}
        {mark === "seal" && (
          <>
            <motion.circle animate={{ fill: color }} cx="50" cy="50" r="44" />
            <motion.circle animate={{ stroke: accent }} cx="50" cy="50" r="36" fill="none" strokeWidth="1.5" strokeDasharray="2 3" />
            <motion.text
              animate={{ fill: accent }}
              x="50"
              y="51"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="44"
              fontStyle="italic"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {initial}
            </motion.text>
          </>
        )}
      </motion.svg>
    </AnimatePresence>
  );
}

function markMarkup(mark: Mark, color: string, accent: string, initial: string) {
  switch (mark) {
    case "arch":
      return `<path fill="${color}" d="M20 92V50a30 30 0 0 1 60 0v42Z"/><path fill="none" stroke="${accent}" stroke-width="6" d="M34 92V52a16 16 0 0 1 32 0v40"/>`;
    case "bloom":
      return `<g transform="translate(50 50)">${[0, 72, 144, 216, 288]
        .map((r) => `<ellipse fill="${color}" cx="0" cy="-21" rx="13" ry="22" transform="rotate(${r})"/>`)
        .join("")}<circle fill="${accent}" r="10"/></g>`;
    case "spark":
      return `<path fill="${color}" d="M50 6c2.4 23 20.6 41.2 44 44-23.4 2.8-41.6 21-44 44-2.4-23-20.6-41.2-44-44C29.4 47.2 47.6 29 50 6Z"/><circle fill="${color}" cx="82" cy="18" r="6"/>`;
    case "seal":
      return `<circle fill="${color}" cx="50" cy="50" r="44"/><circle fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="2 3" cx="50" cy="50" r="36"/><text x="50" y="51" fill="${accent}" font-family="Georgia, serif" font-style="italic" font-size="44" text-anchor="middle" dominant-baseline="central">${initial}</text>`;
  }
}

const exportFonts = {
  editorial: `font-family="Georgia, 'Times New Roman', serif" font-style="italic"`,
  modern: `font-family="Helvetica, Arial, sans-serif" font-weight="700" letter-spacing="-4"`,
  hand: `font-family="Caveat, 'Segoe Script', cursive" font-weight="700"`,
} as const;

function buildLogoSvg(opts: { name: string; mark: Mark; pal: (typeof palettes)[number]; type: (typeof typeStyles)[number]["key"] }) {
  const { name, mark, pal, type } = opts;
  const safe = name.replace(/[<>&"]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${pal.bg}"/>
  <g transform="translate(450 300) scale(3)">${markMarkup(mark, pal.primary, pal.accent, safe.charAt(0).toUpperCase())}</g>
  <text x="600" y="790" text-anchor="middle" font-size="120" fill="${pal.ink}" ${exportFonts[type]}>${safe}</text>
  <text x="600" y="870" text-anchor="middle" font-size="26" letter-spacing="14" fill="${pal.primary}" font-family="Helvetica, Arial, sans-serif">EST. 2026</text>
</svg>`;
}

function Artboard({
  id,
  selected,
  onSelect,
  className = "",
  children,
}: {
  id: FrameId;
  selected: FrameId;
  onSelect: (id: FrameId) => void;
  className?: string;
  children: ReactNode;
}) {
  const f = frames.find((x) => x.id === id)!;
  const isSel = selected === id;
  return (
    <div className={`relative ${className}`} onPointerDown={() => onSelect(id)}>
      <div className={`absolute -top-5 left-0 text-[10px] font-medium ${isSel ? "text-[#0d99ff]" : "text-[#8a8a8a]"}`}>{f.label}</div>
      <div className="relative h-full w-full overflow-hidden rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-12px_rgba(0,0,0,0.18)]">{children}</div>
      {isSel && (
        <motion.div
          layoutId="artboard-selection"
          className="pointer-events-none absolute -inset-[3px] z-20 border-[1.5px] border-[#0d99ff]"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        >
          {["-left-[4px] -top-[4px]", "-right-[4px] -top-[4px]", "-left-[4px] -bottom-[4px]", "-right-[4px] -bottom-[4px]"].map((p) => (
            <span key={p} className={`absolute ${p} h-[7px] w-[7px] border-[1.5px] border-[#0d99ff] bg-white`} />
          ))}
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[3px] bg-[#0d99ff] px-1.5 py-0.5 text-[10px] font-medium text-white">
            {f.size}
          </span>
        </motion.div>
      )}
    </div>
  );
}

function PanelTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-[#1e1e1e]">
      {children}
      {right}
    </div>
  );
}

export default function BrandPlayground() {
  const [name, setName] = useState("Bloom Studio");
  const [p, setP] = useState(0);
  const [t, setT] = useState(0);
  const [m, setM] = useState<Mark>("arch");
  const [selected, setSelected] = useState<FrameId>("logo");
  const [tool, setTool] = useState(0);
  const [cardFront, setCardFront] = useState(true);
  const [exported, setExported] = useState(0);
  const [liked, setLiked] = useState(false);

  const pal = palettes[p];
  const type = typeStyles[t];
  const display = name.trim() || "Your brand";
  const initial = display.charAt(0).toUpperCase();
  const handle = display.toLowerCase().replace(/[^a-z0-9]/g, "") || "brand";

  const shuffle = () => {
    setP((v) => (v + 1 + Math.floor(Math.random() * (palettes.length - 1))) % palettes.length);
    setT(Math.floor(Math.random() * typeStyles.length));
    setM(marks[Math.floor(Math.random() * marks.length)]);
  };

  const exportAll = () => {
    const svg = buildLogoSvg({ name: display, mark: m, pal, type: type.key });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${handle}-logo.svg`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    const id = Date.now();
    setExported(id);
    window.setTimeout(() => setExported((cur) => (cur === id ? 0 : cur)), 2400);
  };

  const tools = [MousePointer2, Frame, PenTool, Type, Hand];

  return (
    <section id="playground" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Brand playground"
          title="Build a mini brand kit, live."
          intro="This is how a project starts in my Figma file. Rename the brand, switch styles and every frame updates."
        />

        <FadeUp>
          <div className="overflow-hidden rounded-[18px] border border-black/10 bg-white text-[#1e1e1e] shadow-[0_50px_100px_-50px_rgba(45,20,34,0.5)]">
            {/* Toolbar */}
            <div className="flex h-11 items-center justify-between bg-[#2c2c2c] px-2 text-white/85">
              <div className="flex items-center gap-1">
                <span className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/10">
                  <FigmaLogo className="h-4 w-auto" />
                </span>
                <span className="mx-1 h-5 w-px bg-white/15" />
                {tools.map((Icon, i) => (
                  <button
                    key={i}
                    onClick={() => setTool(i)}
                    className={`grid h-8 w-8 place-items-center rounded-md transition-colors ${tool === i ? "bg-[#0d99ff] text-white" : "hover:bg-white/10"}`}
                    aria-label={["Move", "Frame", "Pen", "Text", "Hand"][i]}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
              <div className="hidden items-center gap-1.5 text-[12px] md:flex">
                <span className="text-white/45">Drafts /</span>
                <span className="max-w-[180px] truncate font-medium">{display} brand kit</span>
                <ChevronDown className="h-3.5 w-3.5 text-white/45" />
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={shuffle} className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/10" aria-label="Shuffle styles">
                  <Shuffle className="h-4 w-4" />
                </button>
                <span className="relative hidden h-6 w-6 overflow-hidden rounded-full ring-2 ring-[#f24e1e] sm:block">
                  <Image src="/images/sanjida-avatar.jpg" alt="Sanjida" fill sizes="24px" className="object-cover" />
                </span>
                <Play className="hidden h-4 w-4 sm:block" />
                <button
                  onClick={exportAll}
                  className="flex items-center gap-1.5 rounded-md bg-[#0d99ff] px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#0a85e0]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export SVG
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-[1fr_250px] lg:grid-cols-[200px_1fr_250px]">
              {/* Layers */}
              <aside className="hidden border-r border-[#e6e6e6] p-3 lg:block">
                <div className="mb-3 flex gap-3 border-b border-[#e6e6e6] pb-2 text-[11px] font-semibold">
                  <span>Layers</span>
                  <span className="text-[#8a8a8a]">Assets</span>
                </div>
                <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#8a8a8a]">Page 1</div>
                <ul className="space-y-0.5">
                  {frames.map((f) => (
                    <li key={f.id}>
                      <button
                        onClick={() => setSelected(f.id)}
                        className={`relative flex w-full items-center gap-2 rounded-[5px] px-2 py-1.5 text-left text-[12px] transition-colors ${
                          selected === f.id ? "text-[#1e1e1e]" : "text-[#4d4d4d] hover:bg-[#f2f2f2]"
                        }`}
                      >
                        {selected === f.id && (
                          <motion.span layoutId="layer-sel" className="absolute inset-0 rounded-[5px] bg-[#e5f4ff]" transition={{ type: "spring", stiffness: 500, damping: 36 }} />
                        )}
                        <f.icon className={`relative h-3.5 w-3.5 ${selected === f.id ? "text-[#0d99ff]" : "text-[#8a8a8a]"}`} />
                        <span className="relative">{f.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </aside>

              {/* Canvas */}
              <div
                className="relative overflow-hidden bg-[#e9e9e9] p-6 pt-9 sm:p-8 sm:pt-10"
                style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.09) 1px, transparent 0)", backgroundSize: "16px 16px" }}
              >
                <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 xl:[grid-template-areas:'logo_card_post''logo_card_post''app_letter_post'] xl:grid-cols-[1.25fr_1fr_0.95fr] xl:grid-rows-[150px_150px_150px]">
                  <Artboard id="logo" selected={selected} onSelect={setSelected} className="h-[260px] sm:col-span-2 xl:col-span-1 xl:h-auto xl:[grid-area:logo]">
                    <motion.div className="flex h-full flex-col items-center justify-center gap-4" animate={{ backgroundColor: pal.bg }}>
                      <div className="h-20 w-20">
                        <MarkShape mark={m} color={pal.primary} accent={pal.accent} initial={initial} />
                      </div>
                      <motion.div
                        key={type.key + display}
                        initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        className={`${type.className} text-[clamp(1.7rem,2.6vw,2.4rem)] leading-none`}
                        style={{ color: pal.ink }}
                      >
                        {display}
                      </motion.div>
                      <span className="text-[9px] uppercase tracking-[0.35em]" style={{ color: pal.primary }}>
                        Est. 2026
                      </span>
                    </motion.div>
                  </Artboard>

                  <Artboard id="card" selected={selected} onSelect={setSelected} className="h-[230px] xl:h-auto xl:[grid-area:card]">
                    <motion.div className="relative grid h-full place-items-center [perspective:900px]" animate={{ backgroundColor: "#d9d4cf" }}>
                      <div className="absolute inset-0" style={{ backgroundImage: paper }} />
                      <button
                        className="relative h-[52%] w-[78%] max-w-[210px]"
                        onClick={() => setCardFront((f) => !f)}
                        aria-label="Swap business card sides"
                      >
                        {[true, false].map((front) => {
                          const onTop = front === cardFront;
                          return (
                            <motion.div
                              key={String(front)}
                              className="absolute inset-0 overflow-hidden rounded-[4px] shadow-[0_1px_1px_rgba(0,0,0,0.15),0_14px_24px_-10px_rgba(0,0,0,0.45)]"
                              animate={{
                                rotate: onTop ? -4 : 7,
                                x: onTop ? -6 : 14,
                                y: onTop ? 8 : -16,
                                zIndex: onTop ? 2 : 1,
                                backgroundColor: front ? pal.primary : "#fbfaf7",
                              }}
                              transition={{ type: "spring", stiffness: 220, damping: 22 }}
                            >
                              <div className="absolute inset-0 opacity-70 mix-blend-multiply" style={{ backgroundImage: paper }} />
                              {front ? (
                                <div className="relative flex h-full items-center justify-center gap-2 px-3">
                                  <div className="h-7 w-7">
                                    <MarkShape mark={m} color={pal.bg} accent={pal.primary} initial={initial} />
                                  </div>
                                  <span className={`${type.className} truncate text-lg leading-none`} style={{ color: pal.bg }}>
                                    {display}
                                  </span>
                                </div>
                              ) : (
                                <div className="relative flex h-full flex-col justify-between p-3 text-left" style={{ color: pal.ink }}>
                                  <div>
                                    <div className="text-[11px] font-semibold">Your Name</div>
                                    <div className="text-[8px] opacity-60">Founder</div>
                                  </div>
                                  <div className="space-y-[3px] text-[7.5px] opacity-80">
                                    <div className="flex items-center gap-1">
                                      <Mail className="h-2 w-2" /> hello@{handle}.com
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Globe className="h-2 w-2" /> {handle}.com
                                    </div>
                                  </div>
                                  <div className="absolute bottom-3 right-3 h-5 w-5">
                                    <MarkShape mark={m} color={pal.primary} accent={pal.accent} initial={initial} />
                                  </div>
                                </div>
                              )}
                            </motion.div>
                          );
                        })}
                      </button>
                    </motion.div>
                  </Artboard>

                  <Artboard id="post" selected={selected} onSelect={setSelected} className="h-[400px] xl:h-auto xl:[grid-area:post]">
                    <div className="flex h-full flex-col bg-white">
                      <div className="flex items-center gap-1.5 px-2.5 py-2">
                        <motion.span className="grid h-6 w-6 place-items-center rounded-full p-1" animate={{ backgroundColor: pal.primary }}>
                          <MarkShape mark={m} color={pal.bg} accent={pal.primary} initial={initial} />
                        </motion.span>
                        <span className="truncate text-[10px] font-semibold">{handle}</span>
                        <Ellipsis className="ml-auto h-3.5 w-3.5" />
                      </div>
                      <motion.div
                        className="relative flex flex-1 flex-col justify-between overflow-hidden p-4"
                        animate={{ backgroundColor: pal.accent }}
                        onDoubleClick={() => setLiked(true)}
                      >
                        <motion.div className="absolute -bottom-12 -right-10 h-40 w-40 rounded-full" animate={{ backgroundColor: pal.primary }} />
                        <div className="relative h-9 w-9">
                          <MarkShape mark={m} color={pal.primary} accent={pal.bg} initial={initial} />
                        </div>
                        <div className={`${type.className} relative max-w-[90%] text-[clamp(1.1rem,1.6vw,1.45rem)] leading-[1.05]`} style={{ color: pal.ink }}>
                          Something lovely is coming soon.
                        </div>
                      </motion.div>
                      <div className="flex items-center gap-2.5 px-2.5 py-2">
                        <motion.button whileTap={{ scale: 0.7 }} onClick={() => setLiked((l) => !l)} aria-label="Like post">
                          <Heart className={`h-4 w-4 ${liked ? "fill-[#ff3040] text-[#ff3040]" : ""}`} />
                        </motion.button>
                        <MessageCircle className="h-4 w-4 -scale-x-100" />
                        <Send className="h-4 w-4" />
                        <Bookmark className="ml-auto h-4 w-4" />
                      </div>
                      <div className="px-2.5 pb-2.5 text-[9px] leading-snug">
                        <span className="font-semibold">{handle}</span> New chapter, new look. Launching this spring.
                      </div>
                    </div>
                  </Artboard>

                  <Artboard id="app" selected={selected} onSelect={setSelected} className="h-[170px] xl:h-auto xl:[grid-area:app]">
                    <div
                      className="flex h-full items-center justify-center gap-4 px-4"
                      style={{ background: `linear-gradient(135deg, ${pal.ink}, ${pal.primary})` }}
                    >
                      {[CalendarDays, Camera, null, Mail].map((Icon, k) =>
                        Icon ? (
                          <div key={k} className="flex flex-col items-center gap-1 opacity-80">
                            <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-white/90 text-[#3a3a3a] shadow-sm">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="text-[8px] text-white/80">{["Calendar", "Camera", "", "Mail"][k]}</span>
                          </div>
                        ) : (
                          <motion.div key={k} className="flex flex-col items-center gap-1" whileHover={{ scale: 1.08 }}>
                            <motion.span
                              className="grid h-14 w-14 place-items-center rounded-[15px] p-2.5 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.5)]"
                              animate={{ backgroundColor: pal.bg }}
                            >
                              <MarkShape mark={m} color={pal.primary} accent={pal.accent} initial={initial} />
                            </motion.span>
                            <span className="max-w-[64px] truncate text-[9px] font-medium text-white">{display}</span>
                          </motion.div>
                        ),
                      )}
                    </div>
                  </Artboard>

                  <Artboard id="letter" selected={selected} onSelect={setSelected} className="h-[170px] xl:h-auto xl:[grid-area:letter]">
                    <div className="relative h-full bg-[#fdfcfa] p-4">
                      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: paper }} />
                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="h-5 w-5">
                            <MarkShape mark={m} color={pal.primary} accent={pal.accent} initial={initial} />
                          </div>
                          <span className={`${type.className} text-[13px] leading-none`} style={{ color: pal.ink }}>
                            {display}
                          </span>
                        </div>
                        <span className="text-[7px] text-[#8a8a8a]">hello@{handle}.com</span>
                      </div>
                      <div className="relative mt-4 space-y-1.5">
                        {[92, 100, 86, 97, 64].map((w, k) => (
                          <div key={k} className="h-[3px] rounded-full bg-[#e7e3dd]" style={{ width: `${w}%` }} />
                        ))}
                      </div>
                      <motion.div className="absolute inset-x-0 bottom-0 h-1.5" animate={{ backgroundColor: pal.primary }} />
                    </div>
                  </Artboard>
                </div>

                <AnimatePresence>
                  {exported > 0 && (
                    <motion.div
                      key={exported}
                      className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-[#2c2c2c] px-3.5 py-2.5 text-[12px] text-white shadow-xl"
                      initial={{ opacity: 0, y: 16, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    >
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#14ae5c]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      Downloaded {handle}-logo.svg
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Design panel */}
              <aside className="space-y-5 border-t border-[#e6e6e6] p-4 md:border-l md:border-t-0">
                <div className="flex gap-3 border-b border-[#e6e6e6] pb-2 text-[11px] font-semibold">
                  <span>Design</span>
                  <span className="text-[#8a8a8a]">Prototype</span>
                </div>

                <div>
                  <PanelTitle>Brand name</PanelTitle>
                  <input
                    value={name}
                    maxLength={18}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-[5px] border border-[#e6e6e6] bg-[#f5f5f5] px-2.5 py-2 text-[13px] outline-none transition-colors focus:border-[#0d99ff] focus:bg-white"
                    aria-label="Brand name"
                  />
                </div>

                <div>
                  <PanelTitle>Color styles</PanelTitle>
                  <div className="space-y-0.5">
                    {palettes.map((pl, i) => (
                      <button
                        key={pl.name}
                        onClick={() => setP(i)}
                        aria-pressed={p === i}
                        className={`relative flex w-full items-center gap-2.5 rounded-[5px] px-2 py-1.5 text-left text-[12px] ${p === i ? "" : "hover:bg-[#f5f5f5]"}`}
                      >
                        {p === i && <motion.span layoutId="pal-sel" className="absolute inset-0 rounded-[5px] bg-[#e5f4ff]" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                        <span className="relative flex">
                          {[pl.primary, pl.accent, pl.bg, pl.ink].map((c) => (
                            <span key={c} className="-mr-1 h-4 w-4 rounded-full ring-2 ring-white" style={{ background: c }} />
                          ))}
                        </span>
                        <span className="relative ml-1">{pl.name}</span>
                        {p === i && <Check className="relative ml-auto h-3.5 w-3.5 text-[#0d99ff]" />}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    {(["primary", "accent", "bg", "ink"] as const).map((k) => (
                      <div key={k} className="flex items-center gap-1.5 rounded-[5px] bg-[#f5f5f5] px-1.5 py-1">
                        <motion.span className="h-4 w-4 rounded-[3px] ring-1 ring-black/10" animate={{ backgroundColor: pal[k] }} />
                        <span className="font-mono text-[10px] uppercase text-[#4d4d4d]">{pal[k].slice(1)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <PanelTitle>Text styles</PanelTitle>
                  <div className="space-y-0.5">
                    {typeStyles.map((ty, i) => (
                      <button
                        key={ty.key}
                        onClick={() => setT(i)}
                        className={`relative flex w-full items-center gap-2.5 rounded-[5px] px-2 py-1.5 text-left ${t === i ? "" : "hover:bg-[#f5f5f5]"}`}
                      >
                        {t === i && <motion.span layoutId="type-sel" className="absolute inset-0 rounded-[5px] bg-[#e5f4ff]" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                        <span className={`relative w-7 text-[17px] leading-none ${ty.className}`}>Aa</span>
                        <span className="relative text-[12px]">
                          {ty.label}
                          <span className="block text-[10px] text-[#8a8a8a]">{ty.font}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <PanelTitle>Mark</PanelTitle>
                  <div className="grid grid-cols-4 gap-1.5">
                    {marks.map((mk) => (
                      <motion.button
                        key={mk}
                        onClick={() => setM(mk)}
                        whileTap={{ scale: 0.9 }}
                        className={`aspect-square rounded-[6px] border p-2 transition-colors ${m === mk ? "border-[#0d99ff] bg-[#e5f4ff]" : "border-[#e6e6e6] hover:bg-[#f5f5f5]"}`}
                        aria-label={`${mk} mark`}
                        aria-pressed={m === mk}
                      >
                        <MarkShape mark={mk} color={m === mk ? pal.primary : "#b3b3b3"} accent={m === mk ? pal.accent : "#e6e6e6"} initial={initial} />
                      </motion.button>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

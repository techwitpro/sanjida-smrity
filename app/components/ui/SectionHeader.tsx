import type { ReactNode } from "react";
import { FadeUp, RevealWords } from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-14 grid gap-6 sm:mb-16 lg:grid-cols-[1fr_380px] lg:items-end lg:gap-16">
      <div>
        <FadeUp className={`mb-5 flex items-center gap-2 text-sm ${dark ? "text-blush-200/70" : "text-ink-soft"}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
          {eyebrow}
        </FadeUp>
        <RevealWords
          as="h2"
          text={title}
          className="max-w-[760px] font-display text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1] tracking-[-0.03em]"
        />
      </div>
      {intro && (
        <FadeUp delay={0.15} className={`text-[17px] leading-relaxed ${dark ? "text-blush-200/75" : "text-ink-soft"}`}>
          {intro}
        </FadeUp>
      )}
    </div>
  );
}

"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const ROW = 1.2;

function DigitColumn({ digit, active, delay }: { digit: number; active: boolean; delay: number }) {
  return (
    <span
      className="relative inline-block overflow-hidden align-baseline"
      style={{ width: "0.62em", height: `${ROW}em`, lineHeight: `${ROW}em`, marginBlock: `${(1 - ROW) / 2}em` }}
    >
      <motion.span
        className="absolute left-0 top-0 flex w-full flex-col"
        initial={{ y: "0em" }}
        animate={{ y: active ? `${-(digit + 10) * ROW}em` : "0em" }}
        transition={{ type: "spring", stiffness: 70, damping: 17, mass: 1, delay }}
      >
        {[...DIGITS, ...DIGITS].map((d, i) => (
          <span key={i} className="block text-center" style={{ height: `${ROW}em`, lineHeight: `${ROW}em` }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export default function Odometer({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  start = true,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  start?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const active = inView && start;
  const text = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const chars = text.split("");
  let digitIndex = 0;

  return (
    <span ref={ref} className={`inline-flex items-baseline tabular-nums ${className ?? ""}`} aria-label={`${prefix}${text}${suffix}`}>
      <span aria-hidden className="inline-flex">
        {prefix}
        {chars.map((c, i) => {
          if (!/\d/.test(c)) return <span key={i}>{c}</span>;
          const d = digitIndex++;
          return <DigitColumn key={i} digit={Number(c)} active={active} delay={d * 0.07} />;
        })}
        {suffix}
      </span>
    </span>
  );
}

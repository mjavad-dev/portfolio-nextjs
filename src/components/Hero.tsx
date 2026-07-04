"use client";

import { motion } from "framer-motion";
import { person, yearsOfExperience } from "@/content/resume";
import { Typewriter, type Line } from "./Typewriter";

export function Hero() {
  const years = yearsOfExperience();

  const taglineLines: Line[] = [
    {
      kind: "text",
      content: `${person.descriptor} · ${numberToWord(
        years
      )} years shipping for the web,`,
    },
    {
      kind: "text",
      content: "working with product, and breaking things responsibly.",
    },
    {
      kind: "text",
      content: `currently in ${person.currentLocation.toLowerCase()}.`,
      className: "text-ink-muted",
    },
  ];

  return (
    <header className="pt-2 lg:pt-4">
      {/* Name — fluid scaling from 44px (mobile) to ~120px (1440p+) */}
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-display leading-[1.02] tracking-tight text-ink"
        style={{ fontSize: "clamp(2.75rem, 7.2vw, 7.75rem)" }}
      >
        <span>{person.display.first} </span>
        <span className="italic font-medium">{person.display.last}</span>
      </motion.h1>

      {/* tagline — types after the name lands */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="mt-7 sm:mt-8 lg:mt-10"
      >
        <Typewriter
          lines={taglineLines}
          speed={14}
          linePause={60}
          triggerOnView={false}
        />
      </motion.div>
    </header>
  );
}

function numberToWord(n: number): string {
  const words = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
  ];
  return words[n] ?? String(n);
}

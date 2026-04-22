import type { ReactNode } from "react";
import Container from "./Container";

interface PageHeroProps {
  /** Small eyebrow label above the title (e.g. "Mining Discovery") */
  eyebrow: string;
  /** Main page title rendered as <h1> */
  title: string;
  /** Supporting description below the title */
  description: ReactNode;
}

/**
 * Renders a title string where the last word is highlighted in brand-gold.
 * e.g. "About Us" → About <gold>Us</gold>
 * Single-word titles render fully in white.
 */
function GoldenTitle({ text, className }: { text: string; className: string }) {
  const words = text.trim().split(/\s+/);
  if (words.length === 1) return <span className={className}>{text}</span>;
  const firstPart = words.slice(0, -1).join(" ");
  const lastWord = words[words.length - 1];
  return (
    <span className={className}>
      {firstPart}{" "}
      <span className="text-coral">{lastWord}</span>
    </span>
  );
}

/**
 * Standardised dark-navy hero banner used across all section pages.
 * Matches the Magazine page header style (eyebrow + h1 + body text).
 * The second letter of every title is rendered in brand-gold (#A88848).
 *
 * Excluded pages: /categories, /daily-newsletter
 */
export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-navy py-16">
      <Container>
        <p className="text-brand-sand text-xs font-bold tracking-widest uppercase">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
          <GoldenTitle text={title} className="" />
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">{description}</p>
      </Container>
    </section>
  );
}

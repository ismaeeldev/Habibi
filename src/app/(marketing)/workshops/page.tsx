import type { Metadata } from "next";
import { PageHero }           from "@/components/layout/PageHero";
import { DividerCreamToLinen, DividerLinenToPine } from "@/components/ui/SectionDivider";
import { WorkshopsSection }   from "@/components/workshops/WorkshopsSection";
import { CTABanner }          from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Creative Arts Kits & Free Workshops | Biolivier for Gifts",
  description:
    "Creative arts kits with free companion workshops that support " +
    "self-expression, acceptance, and life coaching through art.",
};

/*
 * Feature 4 — Creative Arts Kits & Workshops — /workshops
 * FEATURE_SRS §5 | THEME_GUIDE §2, 3, 5, 7
 *
 * Section order (Prompts 6.1–6.4):
 *   1. PageHero          — hero image, eyebrow / title / script subtitle / CTA
 *   ── wave: cream → linen ──
 *   2. WorkshopsSection  — bg-linen, id="workshops" — 2-col workshop cards
 *   ── wave: linen → deep-pine ──
 *   3. CTABanner         — bg-deep-pine — "Ask About Kits" → /book
 */
export default function WorkshopsPage() {
  return (
    <>

      {/* ── 1. Hero ─────────────────────────────────────────────────────── */}
      <PageHero
        eyebrow="CREATIVE ARTS KITS"
        title="Free Workshops With Creative Arts Kits"
        subtitle="Self-expression, acceptance, and life coaching through art."
        subtitleStyle="script"
        backgroundImage="/assets/workshops/hero-workshops.jpg"
        ctaLabel="Explore Kits & Workshops"
        ctaHref="#workshops"
      />

      {/* ── wave: cream → linen ─────────────────────────────────────────── */}
      <DividerCreamToLinen />

      {/* ── 2. Workshops section (id="workshops") ───────────────────────── */}
      <WorkshopsSection />

      {/* ── wave: linen → deep-pine ─────────────────────────────────────── */}
      <DividerLinenToPine />

      {/* ── 3. CTA Banner ───────────────────────────────────────────────── */}
      <CTABanner
        eyebrow="Limited Spots Available"
        heading="Save Your Seat"
        subtext={
          "Each creative arts kit includes a companion workshop designed to " +
          "support self-expression, acceptance, and confidence. Choose the kit " +
          "that speaks to you, and Claire will guide the creative session."
        }
        buttonLabel="Ask About Kits"
        buttonHref="/book"
        variant="pine"
      />

    </>
  );
}

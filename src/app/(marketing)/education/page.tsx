import type { Metadata } from "next";
import { PageHero }           from "@/components/layout/PageHero";
import { FadeIn }             from "@/components/layout/FadeIn";
import { DividerCreamToLinen, SectionDivider } from "@/components/ui/SectionDivider";
import { CredentialBlock }    from "@/components/education/CredentialBlock";
import { ProgramsGrid }       from "@/components/education/ProgramsGrid";
import { StoryExcerptCard }   from "@/components/education/StoryExcerptCard";
import { CTABanner }          from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Life Coaching Through Connection | Claire Olivier",
  description:
    "Animal-assisted life coaching for children and teens, led by Miss Claire — " +
    "an inclusion specialist focused on confidence, connection, and growth.",
};

/*
 * Feature 3 — Life Coaching for Children & Teens — /education
 * FEATURE_SRS §4 | THEME_GUIDE §2, 3, 5, 6, 7
 *
 * Section order (Prompts 5.1–5.3):
 *   1. PageHero         — hero image, eyebrow / title / script subtitle / CTA
 *   2. Intro            — bg-cream — inclusive philosophy, animal-assisted coaching
 *   ── wave: cream → linen ──
 *   3. CredentialBlock  — bg-linen — photo + credentials, 2-col layout
 *   ── gradient: linen → cream ──
 *   4. ProgramsGrid       — bg-cream, id="programs" — 2×2 program cards
 *   ── gradient: cream → sand ──
 *   5. StoryExcerptCard  — bg-sand — original quail vignette, attribution
 *   ── wave: sand → deep-pine ──
 *   6. CTABanner         — bg-deep-pine — "Book a Life Coaching Consultation" → /book
 */
export default function EducationPage() {
  return (
    <>

      {/* ── 1. Hero ─────────────────────────────────────────────────────── */}
      <PageHero
        eyebrow="LIFE COACHING FOR CHILDREN & TEENS"
        title="Life Coaching Through Connection"
        subtitle="Meet Miss Claire and her gentle quails."
        subtitleStyle="script"
        backgroundImage="/assets/education/hero-education.jpg"
        ctaLabel="Explore Life Coaching"
        ctaHref="#programs"
      />

      {/* ── 2. Intro paragraph ──────────────────────────────────────────── */}
      <section aria-label="About life coaching with Biolivier for Gifts" className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-prose px-4 text-center lg:px-8">

          <FadeIn variant="fadeIn">
            <div
              aria-hidden="true"
              className="mx-auto mb-8 w-12"
              style={{ height: "1px", backgroundColor: "#C9A35A", opacity: 0.7 }}
            />
          </FadeIn>

          <FadeIn variant="fadeUp" delay={0.08}>
            <p className="font-body text-base leading-relaxed text-ink md:text-lg">
              Children are as varied as the worlds they carry inside them. Some
              think in pictures, some in movement, some in the quiet space between
              words — and all of them deserve support where their particular kind
              of brilliant is welcomed, not worked around. At Biolivier for Gifts, we start
              from a simple belief: every child holds the capacity to grow in
              confidence, and they do that best when pressure is replaced with
              connection.
            </p>
          </FadeIn>

          <FadeIn variant="fadeUp" delay={0.16}>
            <p className="mt-5 font-body text-base leading-relaxed text-ink-soft md:text-lg">
              That is where the animals come in. The gentle company of Miss
              Claire&rsquo;s quails lowers the stakes in a way ordinary
              conversation often cannot — creating a calm, unhurried atmosphere
              where curiosity reawakens and self-belief quietly takes root.
            </p>
          </FadeIn>

          <FadeIn variant="fadeIn" delay={0.24}>
            <div
              aria-hidden="true"
              className="mx-auto mt-8 w-12"
              style={{ height: "1px", backgroundColor: "#C9A35A", opacity: 0.7 }}
            />
          </FadeIn>

        </div>
      </section>

      {/* ── wave: cream → linen ─────────────────────────────────────────── */}
      <DividerCreamToLinen />

      {/* ── 3. Credential block ─────────────────────────────────────────── */}
      <CredentialBlock />

      {/* ── gradient: linen → cream ─────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="h-16 w-full"
        style={{ background: "linear-gradient(to bottom, #E7DCC8, #F7F3EC)" }}
      />

      {/* ── 4. Programs grid (id="programs") ────────────────────────────── */}
      <ProgramsGrid />

      {/* ── gradient: cream → sand ──────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="h-16 w-full"
        style={{ background: "linear-gradient(to bottom, #F7F3EC, #DCC8A6)" }}
      />

      {/* ── 5. Story excerpt ────────────────────────────────────────────── */}
      <StoryExcerptCard />

      {/* ── wave: sand → deep-pine ──────────────────────────────────────── */}
      <SectionDivider from="sand" to="deep-pine" />

      {/* ── 6. CTA Banner ───────────────────────────────────────────────── */}
      <CTABanner
        eyebrow="Let's Work Together"
        heading="Begin Life Coaching With Biolivier for Gifts"
        subtext={
          "Every child and teen deserves support that meets them with patience, " +
          "warmth, and respect. Miss Claire partners with families to build " +
          "animal-assisted life coaching sessions that meet each young person " +
          "exactly where they are — and help them take the next step forward."
        }
        buttonLabel="Book a Life Coaching Consultation"
        buttonHref="/book"
        variant="pine"
      />

    </>
  );
}

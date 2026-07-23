import Image from "next/image";
import { FadeIn } from "@/components/layout/FadeIn";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Badge } from "@/components/ui/Badge";
import { motionTokens } from "@/lib/motion";

const STEP = motionTokens.staggerChildren;

/*
 * Credential pills — success-focused life coaching framing.
 */
const PILLS: Array<{ label: string; variant: "sage" | "sand" | "linen" }> = [
  { label: "26+ Years Experience", variant: "sand" },
  { label: "Success-Focused Coaching", variant: "sage" },
  { label: "Safeguarded Programs", variant: "linen" },
  { label: "Family Partnership", variant: "linen" },
];

/**
 * CredentialBlock — Feature 3 (FEATURE_SRS §4 §2).
 *
 * Two-column layout: image left, credentials text right on desktop;
 * stacked (image above, text below) on mobile.
 *
 * Facts included:
 *   - 26+ years supporting children
 *   - South Africa, England, South Korea, Qatar
 *   - Inclusion and success-focused life coaching
 *   - Risk assessments, informed consent, safeguarding documentation
 *
 * THEME_GUIDE §2: sage border on image frame, forest/deep-pine text.
 * THEME_GUIDE §3: font-heading for h2, font-body for prose.
 * THEME_GUIDE §6: radius-lg for image frame, shadow-card, border-soft.
 */
export function CredentialBlock() {
  return (
    <section
      aria-labelledby="credential-heading"
      className="bg-linen py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* ── Left: portrait image ────────────────────────────────────── */}
          {/*
           * THEME_GUIDE §5: soft natural light, warm tones.
           * THEME_GUIDE §6: radius-lg, shadow-card, 1px border-soft.
           * Sage-tinted border adds warmth while nodding to the brand palette.
           */}
          <FadeIn variant="fadeUp" className="flex justify-center lg:justify-start">
            <div
              className="relative w-full max-w-sm overflow-hidden rounded-lg"
              style={{
                border: "2px solid rgba(141,156,122,0.35)", /* sage/35 */
                boxShadow: "0 8px 30px rgba(51,75,58,0.10)",
              }}
            >
              <Image
                src="/assets/education/claire-portrait.png"
                alt="Miss Claire Olivier — life coach and inclusion specialist"
                width={480}
                height={600}
                className="h-auto w-full object-cover object-top"
                priority={false}
              />
            </div>
          </FadeIn>

          {/* ── Right: credentials text ─────────────────────────────────── */}
          <div className="flex flex-col gap-5">

            <FadeIn variant="fadeUp" delay={STEP}>
              <SectionEyebrow showHeart>About Miss Claire</SectionEyebrow>
            </FadeIn>

            <FadeIn variant="fadeUp" delay={STEP * 2}>
              <h2
                id="credential-heading"
                className="font-heading text-3xl font-medium text-deep-pine md:text-4xl"
              >
                Meet Miss Claire
              </h2>
            </FadeIn>

            {/* Paragraph 1 — qualifications, experience, countries */}
            <FadeIn variant="fadeUp" delay={STEP * 3}>
              <p className="font-body text-base leading-relaxed text-ink md:text-lg">
                Claire Olivier brings more than 26 years of child-centred
                experience to her life coaching practice, shaped across four
                countries: South Africa, England, South Korea, and Qatar.
                Wherever she has worked, her guiding conviction has remained
                the same: every child deserves support that recognises their
                strengths and helps them build toward success.
              </p>
            </FadeIn>

            {/* Paragraph 2 — collaborative practice, documentation */}
            <FadeIn variant="fadeUp" delay={STEP * 4}>
              <p className="font-body text-base leading-relaxed text-ink-soft md:text-lg">
                At Biolivier for Gifts, Miss Claire works in close partnership
                with families to shape animal-assisted life coaching around
                each child&rsquo;s goals, confidence, and progress. Every programme
                is underpinned by thoughtful safeguarding, risk assessment,
                informed consent documentation, and clear communication — so
                families can engage with complete confidence.
              </p>
            </FadeIn>

            {/* Credential pills */}
            <FadeIn variant="fadeUp" delay={STEP * 5}>
              <div className="mt-1 flex flex-wrap gap-2">
                {PILLS.map((pill) => (
                  <Badge key={pill.label} variant={pill.variant}>
                    {pill.label}
                  </Badge>
                ))}
              </div>
            </FadeIn>

          </div>
        </div>
      </div>
    </section>
  );
}

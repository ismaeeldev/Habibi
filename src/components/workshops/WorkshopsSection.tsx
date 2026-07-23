import { FadeIn }         from "@/components/layout/FadeIn";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { WorkshopCard }   from "./WorkshopCard";
import { motionTokens }   from "@/lib/motion";

const STEP = motionTokens.staggerChildren;

/*
 * Creative arts kit workshop data — FEATURE_SRS §5.
 *
 * Descriptions are original paraphrases; no verbatim copying from source.
 * Use plain Unicode apostrophes (') in JS strings — HTML entities are not
 * decoded when rendered as React text nodes via {description}.
 *
 * Image filenames match actual files in /public/assets/workshops/:
 *   workshop-watercolour.png, workshop-animalportrait-1.png
 */
const WORKSHOPS = [
  {
    title: "Seeds of Change Creative Arts Kit",
    image: "/assets/workshops/workshop-watercolour.png",
    imageAlt:
      "A child colouring a quail artwork during a creative arts session",
    description:
      "Seeds of Change pairs a creative arts kit with a free companion workshop. " +
      "Working through geometric botanical designs in watercolour and ink, " +
      "participants explore self-expression, acceptance, and gentle life-coaching " +
      "prompts while making something personal and beautiful.",
    included: [
      "All art materials provided",
      "Light refreshments included",
      "Free companion workshop with kit purchase",
      "Life-coaching prompts for self-expression",
      "Additional art supplies available to take home",
    ],
  },
  {
    title: "Animal Portraits Creative Arts Kit",
    image: "/assets/workshops/workshop-animalportrait-1.png",
    imageAlt:
      "A child holding a quail in a classroom artwork scene",
    description:
      "This kit starts from a simple truth: you do not need to be artistic to " +
      "make something honest and real. The free companion workshop guides " +
      "participants through observation, colour, and personal expression while " +
      "building confidence in a calm, supportive way.",
    included: [
      "Creative portrait kit included",
      "Free companion workshop with kit purchase",
      "Confidence-building life-coaching prompts",
    ],
  },
] as const;

/**
 * WorkshopsSection — Feature 4 (FEATURE_SRS §5).
 *
 * id="workshops" is the scroll target for the PageHero CTA.
 *
 * Grid: 2-col desktop (md:grid-cols-2), 1-col mobile — THEME_GUIDE §8.
 * Cards use layout="vertical" so the image sits on top within each 50%-wide
 * column, rather than splitting horizontally inside an already-narrow card.
 *
 * THEME_GUIDE §2: bg-linen alternates with the hero's cream underlay.
 * THEME_GUIDE §3: SectionEyebrow (Montserrat), h2 (Cormorant Garamond).
 */
export function WorkshopsSection() {
  return (
    <section
      id="workshops"
      aria-labelledby="workshops-heading"
      className="bg-linen py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-8">

        {/* ── Section header ──────────────────────────────────────────────── */}
        <div className="mb-14 text-center">

          <FadeIn variant="fadeUp">
            <SectionEyebrow showHeart>Kits & Workshops</SectionEyebrow>
          </FadeIn>

          <FadeIn variant="fadeUp" delay={STEP}>
            <h2
              id="workshops-heading"
              className="mt-3 font-heading text-3xl font-medium text-deep-pine md:text-4xl"
            >
              Create With Support
            </h2>
          </FadeIn>

          <FadeIn variant="fadeUp" delay={STEP * 2}>
            <p className="mx-auto mt-4 max-w-xl font-body text-base leading-relaxed text-ink-soft">
              Each Biolivier creative arts kit comes with a free workshop
              designed to support self-expression, acceptance, and confidence
              through life coaching.
            </p>
          </FadeIn>

        </div>

        {/* ── 2×1 workshop cards grid ─────────────────────────────────────── */}
        {/*
         * THEME_GUIDE §8: 2-col desktop → 1-col mobile.
         * layout="vertical": image sits on top within each card (not image-left),
         * which is appropriate when each card occupies only 50% of the viewport.
         */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {WORKSHOPS.map((w, i) => (
            <FadeIn key={w.title} variant="fadeUp" delay={STEP * (i + 1)} className="h-full">
              <WorkshopCard
                image={w.image}
                imageAlt={w.imageAlt}
                title={w.title}
                description={w.description}
                included={[...w.included]}
                layout="vertical"
              />
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}

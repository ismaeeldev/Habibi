import Image from "next/image";
import { FadeIn } from "@/components/layout/FadeIn";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { motionTokens } from "@/lib/motion";

const STEP = motionTokens.staggerChildren;

export function CertificateSection() {
  return (
    <section
      aria-labelledby="certificate-heading"
      className="bg-cream pb-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-[1fr_0.85fr] lg:gap-14 lg:px-8">
        <div className="flex flex-col gap-5">
          <FadeIn variant="fadeUp">
            <SectionEyebrow showHeart>Certificate</SectionEyebrow>
          </FadeIn>

          <FadeIn variant="fadeUp" delay={STEP}>
            <h2
              id="certificate-heading"
              className="font-heading text-3xl font-medium leading-tight text-deep-pine md:text-4xl"
            >
              Certified Animal-Assisted Intervention Specialist
            </h2>
          </FadeIn>

          <FadeIn variant="fadeUp" delay={STEP * 2}>
            <p className="max-w-xl font-body text-base leading-relaxed text-ink-soft md:text-lg">
              Claire has earned her C-AAIS certificate through the Association
              of Animal-Assisted Intervention Professionals, strengthening the
              care, structure, and safeguarding behind her animal-assisted work.
            </p>
          </FadeIn>
        </div>

        <FadeIn variant="fadeIn" delay={STEP * 3} className="mx-auto w-full max-w-[520px] lg:max-w-[500px]">
          <div className="overflow-hidden rounded-lg border border-border-soft bg-white shadow-card">
            <Image
              src="/assets/about/certificate.png"
              alt="C-AAIS Certified Animal-Assisted Intervention Specialist certificate"
              width={1400}
              height={1400}
              className="h-auto w-full"
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

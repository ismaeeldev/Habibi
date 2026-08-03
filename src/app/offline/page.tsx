import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center bg-cream px-4 py-20">
      <section className="mx-auto max-w-2xl text-center">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Offline
        </p>
        <h1 className="mt-4 font-heading text-4xl font-medium leading-tight text-deep-pine md:text-5xl">
          Biolivier for Gifts is saved for when you reconnect.
        </h1>
        <p className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-ink-soft md:text-lg">
          Your connection seems to be unavailable. Previously visited pages may
          still open, and fresh enquiries or shop updates will load once the
          network returns.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-deep-pine px-6 py-3 font-body text-sm font-semibold text-cream shadow-card transition hover:bg-forest focus:outline-none focus:ring-2 focus:ring-terracotta focus:ring-offset-2"
        >
          Return Home
        </Link>
      </section>
    </main>
  );
}

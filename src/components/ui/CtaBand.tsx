import { ButtonLink } from "./ButtonLink";
import { Icon } from "./Icon";

type CtaLink = {
  label: string;
  href: string;
};

type CtaBandProps = {
  eyebrow?: string;
  heading: string;
  supporting: string;
  primary: CtaLink;
  secondary?: CtaLink;
  headingId?: string;
};

/** Large accent call-to-action band used at the end of main pages. */
export function CtaBand({
  eyebrow = "Let's talk",
  heading,
  supporting,
  primary,
  secondary,
  headingId = "cta-heading",
}: CtaBandProps) {
  return (
    <section className="pb-20 pt-4 lg:pb-28" aria-labelledby={headingId}>
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-12 text-ink sm:rounded-[2.5rem] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
          />

          {/* Small decorative workflow, hidden on smaller screens */}
          <div aria-hidden="true" className="pointer-events-none absolute right-14 top-1/2 hidden -translate-y-1/2 xl:block">
            <div className="flex flex-col items-center gap-0">
              <span className="flex h-16 w-16 rotate-[-4deg] items-center justify-center rounded-2xl border border-ink/10 bg-white/80 text-ink shadow-sm">
                <Icon name="Inbox" className="h-6 w-6" />
              </span>
              <span className="h-9 w-px bg-ink/25" />
              <span className="flex h-16 w-16 translate-x-6 rotate-[3deg] items-center justify-center rounded-2xl bg-ink text-white shadow-sm">
                <Icon name="Send" className="h-6 w-6" />
              </span>
              <span className="h-9 w-px bg-ink/25" />
              <span className="flex h-16 w-16 rotate-[-2deg] items-center justify-center rounded-2xl border border-ink/10 bg-white/80 text-ink shadow-sm">
                <Icon name="CheckCircle2" className="h-6 w-6" />
              </span>
            </div>
          </div>

          <div className="relative max-w-2xl">
            <p className="eyebrow text-ink/80">{eyebrow}</p>
            <h2
              id={headingId}
              className="mt-4 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.038em]"
            >
              {heading}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">{supporting}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink to={primary.href} variant="dark" size="lg" icon="ArrowRight">
                {primary.label}
              </ButtonLink>
              {secondary ? (
                <ButtonLink to={secondary.href} variant="onAccent" size="lg">
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

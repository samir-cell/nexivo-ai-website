import { Link } from "react-router-dom";
import { site } from "../config/site";
import { sectors, sectorsIntro } from "../content/sectors";
import { ButtonLink } from "../components/ui/ButtonLink";
import { CtaBand } from "../components/ui/CtaBand";
import { Icon } from "../components/ui/Icon";
import { PageHero } from "../components/ui/PageHero";

/** Sectors page — industry-specific challenges and practical starting points. */
export function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow={sectorsIntro.eyebrow}
        title={sectorsIntro.headline}
        intro={sectorsIntro.pageIntro}
        supporting={sectorsIntro.pageSupporting}
      />

      {/* Jump links */}
      <div className="border-b border-line bg-white/70">
        <div className="container-page py-5">
          <nav aria-label="Sectors on this page" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Jump to
            </span>
            {sectors.map((sector) => (
              <Link
                key={sector.slug}
                to={`#${sector.slug}`}
                className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink/75 transition-colors hover:border-ink/30 hover:text-ink"
              >
                {sector.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Sector sections */}
      <div className="bg-paper">
        {sectors.map((sector, index) => {
          const reversed = index % 2 === 1;
          const number = String(index + 1).padStart(2, "0");

          return (
            <article key={sector.slug} id={sector.slug} className="border-b border-line">
              <div className="container-page py-14 lg:py-18">
                {/* Sector header */}
                <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-ink">
                      <Icon name={sector.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Sector {number} of {sectors.length}
                      </p>
                      <h2 className="mt-1 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-tight tracking-[-0.035em] text-ink">
                        {sector.name}
                      </h2>
                    </div>
                  </div>
                  <p className="max-w-md text-[0.95rem] leading-relaxed text-muted sm:text-right">
                    {sector.problem}
                  </p>
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
                  {/* Challenges and opportunities */}
                  <div className={`reveal lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="rounded-3xl border border-line bg-canvas p-6">
                        <h3 className="flex items-center gap-3 font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white">
                            <Icon name="Search" className="h-4 w-4" />
                          </span>
                          Common challenges
                        </h3>
                        <ul className="mt-5 space-y-3.5">
                          {sector.challenges.map((challenge) => (
                            <li
                              key={challenge}
                              className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/80"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/35"
                              />
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-3xl border border-line bg-canvas p-6">
                        <h3 className="flex items-center gap-3 font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white">
                            <Icon name="Lightbulb" className="h-4 w-4" />
                          </span>
                          Where automation can help
                        </h3>
                        <ul className="mt-5 space-y-3.5">
                          {sector.opportunities.map((opportunity) => (
                            <li
                              key={opportunity}
                              className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/80"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                                <Icon name="Check" className="h-3 w-3" strokeWidth={2.6} />
                              </span>
                              <span>{opportunity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <ButtonLink
                        to={site.cta.discussIndustry.href}
                        variant="outline"
                        icon="ArrowUpRight"
                      >
                        {site.cta.discussIndustry.label}
                      </ButtonLink>
                      <p className="text-sm text-muted">Tell us how this works in your business.</p>
                    </div>
                  </div>

                  {/* Example workflow and benefits */}
                  <div className={`reveal space-y-4 lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                    <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6">
                      <div
                        aria-hidden="true"
                        className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]"
                      />
                      <div className="relative">
                        <p className="eyebrow text-muted">Example workflow</p>
                        <ol className="mt-6">
                          {sector.workflow.map((step, stepIndex) => (
                            <li
                              key={step}
                              className="relative flex items-center gap-4 pb-5 last:pb-0"
                            >
                              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-line bg-white text-xs font-bold text-ink">
                                {stepIndex + 1}
                              </span>
                              {stepIndex < sector.workflow.length - 1 ? (
                                <span
                                  aria-hidden="true"
                                  className="absolute left-5 top-10 h-[calc(100%-2.5rem)] w-px bg-ink/10"
                                />
                              ) : null}
                              <span className="font-display text-base font-bold leading-snug tracking-[-0.015em] text-ink">
                                {step}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-line bg-white p-6">
                      <h3 className="flex items-center gap-3 font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                          <Icon name="CheckCircle2" className="h-4 w-4" />
                        </span>
                        What improves
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {sector.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/80"
                          >
                            <Icon
                              name="Check"
                              className="mt-1 h-4 w-4 shrink-0 text-ink"
                              strokeWidth={2.4}
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="container-page pb-4 pt-10">
        <p className="reveal flex max-w-4xl items-start gap-2.5 rounded-2xl border border-line bg-surface px-5 py-4 text-sm leading-relaxed text-muted">
          <Icon name="Lightbulb" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
          <span>{sectorsIntro.note}</span>
        </p>
      </div>

      <CtaBand
        eyebrow="Your industry"
        heading={sectorsIntro.cta.heading}
        supporting={sectorsIntro.cta.copy}
        primary={site.cta.discussIndustry}
        secondary={site.cta.exploreServices}
        headingId="sectors-cta-heading"
      />
    </>
  );
}

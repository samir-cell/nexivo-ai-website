import { site } from "../config/site";
import { howWeWorkContent } from "../content/howWeWork";
import { CtaBand } from "../components/ui/CtaBand";
import { Icon } from "../components/ui/Icon";
import { PageHero } from "../components/ui/PageHero";
import { SectionIntro } from "../components/ui/SectionIntro";

/** How We Work page — the full six-step process. Content lives in src/content/howWeWork.ts. */
export function HowWeWorkPage() {
  const { hero, steps, expectations, fitNote, cta } = howWeWorkContent;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.headline}
        intro={hero.intro}
        supporting={hero.supporting}
        chips={hero.highlights}
      />

      {/* Six-step process */}
      <section className="section-pad bg-canvas" aria-labelledby="process-detail-heading">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionIntro
                eyebrow="The full process"
                heading="From first conversation to confident handover."
                intro="Each step has a clear purpose and a tangible output. You will always know where the project stands and what happens next."
                headingId="process-detail-heading"
              />
              <div className="mt-8 rounded-3xl border border-line bg-white p-5">
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                  <Icon name="Lightbulb" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <span>
                    Steps can overlap slightly on small projects. The order stays the same: understand first,
                    build second.
                  </span>
                </p>
              </div>
            </div>
          </div>

          <ol className="space-y-4 lg:col-span-8">
            {steps.map((step) => (
              <li
                key={step.number}
                className="reveal rounded-[1.75rem] border border-line bg-white p-6 sm:rounded-[2rem] sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-center gap-4">
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold ${
                      step.number === "01" ? "bg-accent text-white" : "bg-ink text-white"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Step {Number(step.number)} of {steps.length}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl font-extrabold tracking-[-0.03em] text-ink">
                      {step.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink">
                  {step.tagline}
                </p>
                <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
                  {step.description}
                </p>

                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-line bg-canvas p-5">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      What we do
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {step.activities.map((activity) => (
                        <li key={activity} className="flex gap-2.5 text-sm leading-relaxed text-ink/80">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                            <Icon name="Check" className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-accent/70 bg-accent/20 p-5">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/80">
                      What you leave with
                    </h4>
                    <p className="mt-3 font-display text-base font-bold leading-snug tracking-[-0.015em] text-ink sm:text-lg">
                      {step.outcome}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Expectations */}
      <section className="section-pad bg-canvas pt-0" aria-labelledby="expectations-heading">
        <div className="container-page">
          <div className="on-dark reveal relative overflow-hidden rounded-[2rem] bg-ink px-5 py-12 text-white sm:rounded-[2.75rem] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div
              aria-hidden="true"
              className="dot-grid-light dot-fade-dark pointer-events-none absolute inset-0 opacity-50"
            />
            <div className="relative">
              <SectionIntro
                light
                eyebrow={expectations.eyebrow}
                heading={expectations.heading}
                headingId="expectations-heading"
                className="max-w-3xl"
              />

              <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-3">
                {expectations.columns.map((column, columnIndex) => {
                  const isBoundaryColumn = columnIndex === expectations.columns.length - 1;
                  return (
                    <div
                      key={column.title}
                      className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-7"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/20 text-[#b9b2ff]">
                        <Icon name={column.icon} className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.02em] text-white">
                        {column.title}
                      </h3>
                      <ul className="mt-5 space-y-3.5">
                        {column.items.map((item) => (
                          <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/70">
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isBoundaryColumn ? "bg-white/10 text-white/70" : "bg-accent text-white"
                              }`}
                            >
                              <Icon
                                name={isBoundaryColumn ? "X" : "Check"}
                                className="h-3 w-3"
                                strokeWidth={2.6}
                              />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fit note */}
      <section className="pb-6" aria-labelledby="fit-note-heading">
        <div className="container-page">
          <div className="reveal rounded-[2rem] border border-accent bg-accent/25 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
            <div className="grid gap-4 lg:grid-cols-12 lg:items-center lg:gap-10">
              <h2
                id="fit-note-heading"
                className="font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl lg:col-span-6"
              >
                {fitNote.heading}
              </h2>
              <p className="text-base leading-relaxed text-ink/75 sm:text-lg lg:col-span-6">
                {fitNote.copy}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start here"
        heading={cta.heading}
        supporting={cta.copy}
        primary={site.cta.discussRequirements}
        secondary={site.cta.exploreServices}
        headingId="how-we-work-cta-heading"
      />
    </>
  );
}

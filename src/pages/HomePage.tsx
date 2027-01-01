import { Link } from "react-router-dom";
import { site } from "../config/site";
import {
  benefitsSection,
  faqSection,
  finalCta,
  hero,
  integrationsSection,
  outcomesSection,
  problemsSection,
  processSection,
  servicesSection,
  whySection,
} from "../content/home";
import { sectors, sectorsIntro } from "../content/sectors";
import { featuredServices } from "../content/services";
import { ButtonLink } from "../components/ui/ButtonLink";
import { CtaBand } from "../components/ui/CtaBand";
import { FaqAccordion } from "../components/ui/FaqAccordion";
import { Icon } from "../components/ui/Icon";
import { SectionIntro } from "../components/ui/SectionIntro";
import { WorkflowExplorer } from "../components/workflow/WorkflowExplorer";
import { HeroWorkflowDashboard } from "../components/hero/HeroWorkflowDashboard";

/** Homepage — the main conversion page. Content lives in src/content/home.ts. */
export function HomePage() {
  return (
    <>
      {/* ============================== HERO ============================== */}
      <section
        className="relative overflow-hidden"
        aria-labelledby="hero-heading"
        data-pointer-dots
      >
        <div
          aria-hidden="true"
          className="dot-grid dot-fade pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-dot-grid pointer-events-none absolute inset-0"
        />
        <div className="container-page relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-[0.01em] text-ink shadow-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-6 font-display text-[clamp(2.35rem,6.4vw,4.7rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink"
            >
              Automate Routine Work.
              <br /> <span className="text-accent">Focus on What Matters.</span>
            </h1>

            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-muted sm:text-lg">
              {hero.supporting}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                to={site.cta.discussBusiness.href}
                variant="primary"
                size="lg"
                icon="ArrowRight"
              >
                {site.cta.discussBusiness.label}
              </ButtonLink>
              <ButtonLink to={site.cta.exploreSolutions.href} variant="outline" size="lg">
                {site.cta.exploreSolutions.label}
              </ButtonLink>
            </div>

            <p className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-muted">
              <Icon name="MapPin" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
              <span>{hero.smallLine}</span>
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-line pt-6">
              {hero.traits.map((trait) => (
                <li key={trait} className="flex items-center gap-2 text-sm text-ink/75">
                  <span className="flex h-[1.15rem] w-[1.15rem] shrink-0 items-center justify-center rounded-full bg-accent text-white">
                    <Icon name="Check" className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  {trait}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <HeroWorkflowDashboard />
          </div>
        </div>
      </section>

      {/* ====================== INTERACTIVE AUTOMATION DEMO ====================== */}
      <section
        id="automation-demo"
        className="section-pad border-y border-line bg-paper"
        aria-labelledby="automation-heading"
      >
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="reveal lg:col-span-5">
            <SectionIntro
              eyebrow="Interactive demo"
              heading="See how one enquiry moves through the workflow."
              intro="Select a stage to see what happens for your team and your customer — and the practical benefit at each step."
              headingId="automation-heading"
            />
            <div className="mt-8">
              <ButtonLink
                to={site.cta.exploreAllServices.href}
                variant="outline"
                size="lg"
                icon="ArrowRight"
              >
                {site.cta.exploreAllServices.label}
              </ButtonLink>
            </div>
          </div>
          <div className="reveal lg:col-span-7">
            <WorkflowExplorer />
          </div>
        </div>
      </section>

      {/* ============================ PROBLEMS ============================ */}
      <section className="section-pad bg-canvas" aria-labelledby="problems-heading">
        <div className="container-page">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-7"
              eyebrow={problemsSection.eyebrow}
              heading={problemsSection.heading}
              headingId="problems-heading"
            />
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pb-1.5">
              {problemsSection.intro}
            </p>
          </div>

          <ul className="reveal mt-11 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {problemsSection.problems.map((problem, index) => (
              <li
                key={problem.title}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="icon-badge group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon name={problem.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-bold tracking-[0.08em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                  {problem.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{problem.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ BENEFITS + BEFORE/AFTER ============================ */}
      <section className="section-pad bg-canvas" aria-labelledby="benefits-heading">
        <div className="container-page">
          <div className="on-dark reveal relative overflow-hidden rounded-[2rem] bg-ink px-5 py-12 text-white sm:rounded-[2.75rem] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div
              aria-hidden="true"
              className="dot-grid-light dot-fade-dark pointer-events-none absolute inset-0 opacity-50"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl"
            />
            <div className="relative">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <SectionIntro
                  light
                  className="lg:col-span-7"
                  eyebrow={benefitsSection.eyebrow}
                  heading={benefitsSection.heading}
                  headingId="benefits-heading"
                />
                <p className="text-base leading-relaxed text-white/70 sm:text-lg lg:col-span-5 lg:pb-1.5">
                  {benefitsSection.intro}
                </p>
              </div>

              <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                {benefitsSection.benefits.map((benefit) => (
                  <li
                    key={benefit.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/20 text-[#b9b2ff]">
                      <Icon name={benefit.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-extrabold tracking-[-0.015em] text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{benefit.copy}</p>
                  </li>
                ))}
              </ul>

              {/* Before / after workflow */}
              <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">
                      {benefitsSection.before.label}
                    </span>
                    <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-white sm:text-xl">
                      {benefitsSection.before.title}
                    </h3>
                  </div>
                  <ol className="mt-6">
                    {benefitsSection.before.steps.map((step, index) => (
                      <li key={step} className="relative flex gap-3.5 pb-5 last:pb-0">
                        <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-ink text-[11px] font-bold text-white/70">
                          {index + 1}
                        </span>
                        {index < benefitsSection.before.steps.length - 1 ? (
                          <span
                            aria-hidden="true"
                            className="absolute left-[13px] top-7 h-[calc(100%-1.25rem)] w-px bg-white/15"
                          />
                        ) : null}
                        <span className="pt-0.5 text-sm leading-relaxed text-white/70 sm:text-[0.95rem]">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 flex items-start gap-2.5 border-t border-white/10 pt-5 text-sm text-white/70">
                    <Icon name="Hourglass" className="mt-0.5 h-4 w-4 shrink-0" />
                    Every step waits for someone to remember.
                  </p>
                </div>

                <div className="rounded-3xl border border-white bg-white p-5 text-ink sm:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      {benefitsSection.after.label}
                    </span>
                    <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink sm:text-xl">
                      {benefitsSection.after.title}
                    </h3>
                  </div>
                  <ol className="mt-6">
                    {benefitsSection.after.steps.map((step, index) => (
                      <li key={step} className="relative flex gap-3.5 pb-5 last:pb-0">
                        <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                          <Icon name="Check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                        </span>
                        {index < benefitsSection.after.steps.length - 1 ? (
                          <span
                            aria-hidden="true"
                            className="absolute left-[13px] top-7 h-[calc(100%-1.25rem)] w-px bg-accent/25"
                          />
                        ) : null}
                        <span className="pt-0.5 text-sm font-medium leading-relaxed text-ink/85 sm:text-[0.95rem]">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 flex items-start gap-2.5 border-t border-line pt-5 text-sm text-muted">
                    <Icon name="CheckCircle2" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    The process moves forward, even on busy days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ SERVICES ============================ */}
      <section id="services" className="section-pad bg-paper" aria-labelledby="services-heading">
        <div className="container-page">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-7"
              eyebrow={servicesSection.eyebrow}
              heading={servicesSection.heading}
              headingId="services-heading"
            />
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pb-1.5">
              {servicesSection.intro}
            </p>
          </div>

          <ul className="reveal mt-11 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {featuredServices.map((service, index) => (
              <li
                key={service.slug}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="icon-badge group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon name={service.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-bold tracking-[0.08em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-ink">
                  <Link
                    to={`/services/#${service.slug}`}
                    className="rounded-sm decoration-accent decoration-2 underline-offset-4 hover:underline"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-muted">
                  {service.summary}
                </p>
                <Link
                  to={`/services/#${service.slug}`}
                  className="arrow-link mt-6 w-fit"
                  aria-label={`${servicesSection.cardLinkLabel}: ${service.title}`}
                >
                  {servicesSection.cardLinkLabel}
                  <Icon name="ArrowUpRight" className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex justify-center">
            <ButtonLink
              to={site.cta.exploreAllServices.href}
              variant="outline"
              size="lg"
              icon="ArrowRight"
            >
              {site.cta.exploreAllServices.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ============================ INTEGRATIONS ============================ */}
      <section
        id="integrations"
        className="section-pad border-y border-line bg-canvas"
        aria-labelledby="integrations-heading"
      >
        <div className="container-page">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-7"
              eyebrow={integrationsSection.eyebrow}
              heading={integrationsSection.heading}
              headingId="integrations-heading"
            />
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pb-1.5">
              {integrationsSection.intro}
            </p>
          </div>

          <ul className="reveal mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 xl:grid-cols-4">
            {integrationsSection.tools.map((tool) => (
              <li
                key={tool.name}
                className="group flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <Icon name={tool.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[0.95rem] font-bold leading-tight tracking-[-0.01em] text-ink">
                    {tool.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted">{tool.note}</span>
                </span>
              </li>
            ))}
          </ul>

          <p className="reveal mt-8 flex max-w-4xl items-start gap-2.5 rounded-2xl border border-line bg-white px-5 py-4 text-sm leading-relaxed text-muted">
            <Icon name="Lightbulb" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{integrationsSection.note}</span>
          </p>
        </div>
      </section>

      {/* ============================= INDUSTRIES ============================ */}
      <section
        id="sectors"
        className="section-pad bg-paper"
        aria-labelledby="sectors-heading"
      >
        <div className="container-page">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-7"
              eyebrow={sectorsIntro.eyebrow}
              heading={sectorsIntro.headline}
              headingId="sectors-heading"
            />
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pb-1.5">
              {sectorsIntro.homeIntro}
            </p>
          </div>

          <ul className="reveal mt-11 grid gap-4 md:grid-cols-2 lg:mt-14">
            {sectors.map((sector, index) => (
              <li
                key={sector.slug}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="icon-badge group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <Icon name={sector.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-ink">
                      <Link
                        to={`/sectors/#${sector.slug}`}
                        className="rounded-sm decoration-accent decoration-2 underline-offset-4 hover:underline"
                      >
                        {sector.name}
                      </Link>
                    </h3>
                  </div>
                  <span className="font-display text-sm font-bold tracking-[0.08em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <dl className="mt-5 flex flex-1 flex-col gap-3.5 text-[0.95rem] leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      The challenge
                    </dt>
                    <dd className="mt-1 text-ink/85">{sector.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      With automation
                    </dt>
                    <dd className="mt-1 text-ink/85">{sector.help}</dd>
                  </div>
                  <div className="mt-auto rounded-2xl border border-line bg-canvas p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      The benefit
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{sector.benefit}</dd>
                  </div>
                </dl>

                <Link
                  to={`/sectors/#${sector.slug}`}
                  className="arrow-link arrow-link--right mt-5 w-fit text-sm"
                  aria-label={`Sector details: ${sector.name}`}
                >
                  Sector details
                  <Icon name="ArrowRight" className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex justify-center">
            <ButtonLink to={site.cta.exploreSectors.href} variant="dark" size="lg" icon="ArrowRight">
              {site.cta.exploreSectors.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ============================= PROCESS ============================ */}
      <section className="section-pad border-y border-line bg-canvas" aria-labelledby="process-heading">
        <div className="container-page">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-7"
              eyebrow={processSection.eyebrow}
              heading={processSection.heading}
              headingId="process-heading"
            />
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pb-1.5">
              {processSection.intro}
            </p>
          </div>

          <ol className="reveal relative mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
            {processSection.steps.map((step, index) => (
              <li
                key={step.number}
                className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl font-display text-sm font-extrabold ${
                      index === 0 ? "bg-accent text-white" : "border border-line bg-canvas text-ink"
                    }`}
                  >
                    {step.number}
                  </span>
                  {index < processSection.steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-gradient-to-r from-accent/50 to-line lg:block"
                    />
                  ) : null}
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-[-0.025em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex justify-center">
            <ButtonLink
              to={site.cta.seeHowWeWork.href}
              variant="outline"
              size="lg"
              icon="ArrowRight"
            >
              {site.cta.seeHowWeWork.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ============================ OUTCOMES ============================ */}
      <section className="section-pad bg-paper" aria-labelledby="outcomes-heading">
        <div className="container-page">
          <SectionIntro
            align="center"
            eyebrow={outcomesSection.eyebrow}
            heading={outcomesSection.heading}
            intro={outcomesSection.intro}
            headingId="outcomes-heading"
          />

          <ul className="reveal mt-11 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {outcomesSection.outcomes.map((outcome) => (
              <li
                key={outcome.title}
                className="flex h-full gap-4 rounded-3xl border border-line bg-white p-6 transition-colors duration-300 hover:border-accent/40"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                  <Icon name="Check" className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold leading-snug tracking-[-0.02em] text-ink">
                    {outcome.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{outcome.copy}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="reveal mx-auto mt-8 flex max-w-3xl items-start gap-2.5 rounded-2xl border border-line bg-surface px-5 py-4 text-sm leading-relaxed text-muted">
            <Icon name="Lightbulb" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{outcomesSection.note}</span>
          </p>
        </div>
      </section>

      {/* ============================== WHY =============================== */}
      <section className="section-pad border-t border-line bg-canvas" aria-labelledby="why-heading">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionIntro
                eyebrow={whySection.eyebrow}
                heading={whySection.heading}
                intro={whySection.intro}
                headingId="why-heading"
              />
              <div className="mt-8 rounded-3xl border border-line bg-white p-5">
                <p className="font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink">
                  “If a simpler fix is better, we will say so.”
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  That is what a practical partner should do.
                </p>
              </div>
            </div>
          </div>

          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {whySection.reasons.map((reason) => (
              <li key={reason.title} className="reveal border-t border-line pt-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-accent">
                  <Icon name={reason.icon} className="h-[1.15rem] w-[1.15rem]" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                  {reason.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{reason.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =============================== FAQ ============================== */}
      <section className="section-pad border-t border-line bg-paper" aria-labelledby="faq-heading">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionIntro
                eyebrow={faqSection.eyebrow}
                heading={faqSection.heading}
                intro={faqSection.intro}
                headingId="faq-heading"
              />
              <ButtonLink
                to={site.cta.startConversation.href}
                variant="outline"
                icon="ArrowUpRight"
                className="mt-7"
              >
                {site.cta.startConversation.label}
              </ButtonLink>
            </div>
          </div>
          <div className="reveal lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* ============================ FINAL CTA =========================== */}
      <CtaBand
        eyebrow={finalCta.eyebrow}
        heading={finalCta.heading}
        supporting={finalCta.supporting}
        primary={site.cta.startConversation}
        secondary={site.cta.exploreServices}
        headingId="final-cta-heading"
      />
    </>
  );
}

import { Link } from "react-router-dom";
import { site } from "../config/site";
import { services, servicesIntro, type Service, type ServiceTone } from "../content/services";
import { ButtonLink } from "../components/ui/ButtonLink";
import { CtaBand } from "../components/ui/CtaBand";
import { Icon } from "../components/ui/Icon";
import { PageHero } from "../components/ui/PageHero";
import { SectionIntro } from "../components/ui/SectionIntro";

type ToneStyle = {
  panel: string;
  label: string;
  iconBox: string;
  stepBox: string;
  line: string;
  stepText: string;
  note: string;
  noteIcon: string;
  pattern: string;
};

const toneStyles: Record<ServiceTone, ToneStyle> = {
  canvas: {
    panel: "border-line bg-canvas",
    label: "text-muted",
    iconBox: "border-line bg-white text-ink",
    stepBox: "border-line bg-white text-ink",
    line: "bg-line",
    stepText: "text-ink",
    note: "border-line bg-white/80 text-muted",
    noteIcon: "text-ink",
    pattern: "dot-grid opacity-35",
  },
  surface: {
    panel: "border-line bg-surface",
    label: "text-muted",
    iconBox: "border-line bg-white text-ink",
    stepBox: "border-line bg-white text-ink",
    line: "bg-ink/10",
    stepText: "text-ink",
    note: "border-line bg-white/70 text-muted",
    noteIcon: "text-ink",
    pattern: "dot-grid opacity-30",
  },
  ink: {
    panel: "border-ink bg-ink text-white",
    label: "text-white/55",
    iconBox: "border-white/15 bg-white/10 text-accent",
    stepBox: "border-white/15 bg-white/[0.06] text-white",
    line: "bg-white/15",
    stepText: "text-white",
    note: "border-white/10 bg-white/[0.05] text-white/65",
    noteIcon: "text-accent",
    pattern: "dot-grid-light opacity-25",
  },
};

/** Visual panel that shows a simplified four-step flow for a service. */
function ServiceFlowPanel({ service }: { service: Service }) {
  const tone = toneStyles[service.tone];

  return (
    <div className={`relative overflow-hidden rounded-[2rem] border p-6 sm:p-8 ${tone.panel}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)] ${tone.pattern}`}
      />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${tone.label}`}>
            Example workflow
          </p>
          <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${tone.iconBox}`}>
            <Icon name={service.icon} className="h-5 w-5" />
          </span>
        </div>

        <ol className="mt-7">
          {service.flow.map((step, index) => (
            <li key={step} className="relative flex items-center gap-4 pb-5 last:pb-0">
              <span
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border text-xs font-bold ${tone.stepBox}`}
              >
                {index + 1}
              </span>
              {index < service.flow.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={`absolute left-5 top-10 h-[calc(100%-2.5rem)] w-px ${tone.line}`}
                />
              ) : null}
              <span
                className={`font-display text-base font-bold leading-snug tracking-[-0.015em] sm:text-[1.05rem] ${tone.stepText}`}
              >
                {step}
              </span>
            </li>
          ))}
        </ol>

        <p
          className={`mt-7 flex items-start gap-2.5 rounded-2xl border p-4 text-sm leading-relaxed ${tone.note}`}
        >
          <Icon name="Lightbulb" className={`mt-0.5 h-4 w-4 shrink-0 ${tone.noteIcon}`} />
          <span>A simplified view. The final workflow is shaped around your tools and process.</span>
        </p>
      </div>
    </div>
  );
}

/** Services page — detailed overview of every service. Content lives in src/content/services.ts. */
export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesIntro.eyebrow}
        title={servicesIntro.headline}
        intro={servicesIntro.intro}
        supporting={servicesIntro.supporting}
      />

      {/* Jump links */}
      <div className="border-b border-line bg-white/70">
        <div className="container-page py-5">
          <nav aria-label="Services on this page" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Jump to
            </span>
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`#${service.slug}`}
                className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink/75 transition-colors hover:border-ink/30 hover:text-ink"
              >
                {service.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Service sections */}
      <div className="bg-paper">
        {services.map((service, index) => {
          const reversed = index % 2 === 1;
          const number = String(index + 1).padStart(2, "0");

          return (
            <article key={service.slug} id={service.slug} className="border-b border-line">
              <div className="container-page py-14 lg:py-20">
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`reveal lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-3 text-sm text-muted">
                      <span className="font-display text-base font-extrabold text-ink">{number}</span>
                      <span aria-hidden="true" className="h-px w-8 bg-line" />
                      <span>
                        Service {index + 1} of {services.length}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                      {service.summary}
                    </p>

                    <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-line bg-canvas p-5">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          The problem
                        </dt>
                        <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink/85">
                          {service.problem}
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-line bg-canvas p-5">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          How it helps
                        </dt>
                        <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink/85">
                          {service.solution}
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-line bg-canvas p-5 sm:col-span-2">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          In everyday work
                        </dt>
                        <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink/85">
                          {service.example}
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-accent bg-accent/25 p-5 sm:col-span-2">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/80">
                          What improves
                        </dt>
                        <dd className="mt-2 text-[0.95rem] font-medium leading-relaxed text-ink">
                          {service.benefit}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-7">
                      <ButtonLink
                        to={site.cta.discussService.href}
                        variant="outline"
                        icon="ArrowUpRight"
                      >
                        {site.cta.discussService.label}
                      </ButtonLink>
                    </div>
                  </div>

                  <div className={`reveal lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                    <ServiceFlowPanel service={service} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* What every engagement includes */}
      <section className="section-pad border-b border-line bg-surface" aria-labelledby="engagement-heading">
        <div className="container-page">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-7"
              eyebrow="How we engage"
              heading={servicesIntro.engagementHeading}
              headingId="engagement-heading"
            />
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pb-1.5">
              {servicesIntro.engagementIntro}
            </p>
          </div>

          <ul className="reveal mt-11 grid gap-4 md:grid-cols-3">
            {servicesIntro.engagementIncludes.map((item, index) => (
              <li key={item.title} className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
                    <Icon
                      name={index === 0 ? "ClipboardList" : index === 1 ? "ClipboardCheck" : "Handshake"}
                      className="h-5 w-5"
                    />
                  </span>
                  <span className="font-display text-sm font-bold tracking-[0.08em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.copy}</p>
              </li>
            ))}
          </ul>

          <p className="reveal mt-8 flex max-w-3xl items-start gap-2.5 rounded-2xl border border-line bg-white px-5 py-4 text-sm leading-relaxed text-muted">
            <Icon name="Lightbulb" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
            <span>{servicesIntro.note}</span>
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        heading={servicesIntro.cta.heading}
        supporting={servicesIntro.cta.copy}
        primary={site.cta.startConversation}
        secondary={site.cta.exploreSectors}
        headingId="services-cta-heading"
      />
    </>
  );
}

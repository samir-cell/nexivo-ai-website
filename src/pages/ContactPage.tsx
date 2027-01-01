import { contactLinks, hasAllContactLinks, site } from "../config/site";
import { contactContent } from "../content/contact";
import type { IconName } from "../lib/icons";
import { ButtonLink } from "../components/ui/ButtonLink";
import { Icon } from "../components/ui/Icon";
import { PageHero } from "../components/ui/PageHero";
import { SectionIntro } from "../components/ui/SectionIntro";

type Channel = {
  key: string;
  icon: IconName;
  label: string;
  value: string;
  hint: string;
  href: string | null;
  actionLabel: string;
  newTab?: boolean;
};

/**
 * Contact page. This site is static and has no form handler.
 * Contact options become live links automatically once the official
 * details in src/config/site.ts are filled in.
 */
export function ContactPage() {
  const { hero, channels, whatToMention, nextSteps, closing } = contactContent;

  const channelItems: Channel[] = [
    {
      key: "email",
      icon: "Mail",
      label: site.cta.emailUs,
      value: site.contact.email,
      hint: channels.emailHint,
      href: contactLinks.email,
      actionLabel: "Send an email",
    },
    {
      key: "phone",
      icon: "Phone",
      label: site.cta.callUs,
      value: site.contact.phone,
      hint: channels.phoneHint,
      href: contactLinks.phone,
      actionLabel: "Call us",
    },
    {
      key: "linkedin",
      icon: "Linkedin",
      label: site.cta.connectLinkedIn,
      value: site.contact.linkedinUrl,
      hint: channels.linkedinHint,
      href: contactLinks.linkedin,
      actionLabel: "Open LinkedIn",
      newTab: true,
    },
  ];

  const closingLink = contactLinks.email
    ? { label: site.cta.emailUs, href: contactLinks.email }
    : contactLinks.phone
      ? { label: site.cta.callUs, href: contactLinks.phone }
      : null;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.headline}
        intro={hero.copy}
        supporting={hero.smallLine}
      />

      {/* Contact options */}
      <section
        id="contact-options"
        className="section-pad bg-paper"
        aria-labelledby="channels-heading"
      >
        <div className="container-page">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-7"
              eyebrow={channels.eyebrow}
              heading={channels.heading}
              headingId="channels-heading"
            />
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pb-1.5">
              {channels.intro}
            </p>
          </div>

          <ul className="reveal mt-11 grid gap-4 lg:mt-14 lg:grid-cols-3">
            {channelItems.map((channel) => {
              const active = Boolean(channel.href);

              const body = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                        active
                          ? "bg-ink text-white transition-colors group-hover:bg-accent group-hover:text-ink"
                          : "border border-line bg-white text-muted"
                      }`}
                    >
                      <Icon name={channel.icon} className="h-5 w-5" />
                    </span>
                    {active ? (
                      <span className="rounded-full bg-accent/35 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink">
                        Available
                      </span>
                    ) : (
                      <span className="rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        {channels.placeholderLabel}
                      </span>
                    )}
                  </div>

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {channel.label}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-extrabold leading-snug tracking-[-0.025em] text-ink [overflow-wrap:anywhere]">
                    {channel.value}
                  </h2>
                  <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-muted">
                    {channel.hint}
                  </p>
                  <p
                    className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${
                      active ? "text-ink" : "text-muted"
                    }`}
                  >
                    {active ? channel.actionLabel : "This link will activate once the detail is published."}
                    {active ? (
                      <Icon
                        name="ArrowUpRight"
                        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    ) : null}
                  </p>
                </>
              );

              return (
                <li key={channel.key} className="h-full">
                  {channel.href ? (
                    <a
                      href={channel.href}
                      {...(channel.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      aria-label={`${channel.label}: ${channel.value}`}
                      className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(23,23,23,0.03)] transition duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-card sm:p-7"
                    >
                      {body}
                    </a>
                  ) : (
                    <div
                      data-state="placeholder"
                      className="flex h-full flex-col rounded-3xl border border-dashed border-ink/20 bg-surface/60 p-6 sm:p-7"
                    >
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {!hasAllContactLinks ? (
            <p className="reveal mt-6 flex max-w-4xl items-start gap-2.5 rounded-2xl border border-line bg-canvas px-5 py-4 text-sm leading-relaxed text-muted">
              <Icon name="Lightbulb" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
              <span>{channels.placeholderNotice}</span>
            </p>
          ) : null}
        </div>
      </section>

      {/* What to mention + what happens next */}
      <section
        className="section-pad border-y border-line bg-surface"
        aria-labelledby="mention-heading"
      >
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="reveal lg:col-span-5">
            <div className="h-full rounded-3xl border border-line bg-white p-6 sm:p-8">
              <p className="eyebrow text-muted">{whatToMention.eyebrow}</p>
              <h2
                id="mention-heading"
                className="mt-4 font-display text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-3xl"
              >
                {whatToMention.heading}
              </h2>
              <ul className="mt-6 space-y-4">
                {whatToMention.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                      <Icon name="Check" className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <p className="eyebrow text-muted">{nextSteps.eyebrow}</p>
            <h2
              id="next-steps-heading"
              className="mt-4 font-display text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-3xl"
            >
              {nextSteps.heading}
            </h2>

            <ol className="mt-8">
              {nextSteps.steps.map((step, index) => (
                <li key={step.number} className="relative grid grid-cols-[auto_1fr] gap-5 pb-7 last:pb-0">
                  <div className="relative">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink font-display text-sm font-extrabold text-white">
                      {step.number}
                    </span>
                    {index < nextSteps.steps.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-11 h-[calc(100%-2.75rem)] w-px -translate-x-1/2 bg-line"
                      />
                    ) : null}
                  </div>
                  <div>
                    <h3 className="pt-1 font-display text-lg font-extrabold tracking-[-0.02em] text-ink sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-[0.95rem] leading-relaxed text-muted">
                      {step.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Closing note */}
      <section className="pb-20 pt-10 lg:pb-28 lg:pt-14" aria-labelledby="contact-closing-heading">
        <div className="container-page">
  <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#6558e8_0%,#5a4fe0_55%,#4779f5_100%)] px-6 py-10 text-white sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-14">
            <div
              aria-hidden="true"
              className="dot-grid-light pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
            />
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2
                  id="contact-closing-heading"
                  className="font-display text-[clamp(1.8rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em]"
                >
                  {closing.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">{closing.copy}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                {closingLink ? (
                  <ButtonLink to={closingLink.href} variant="dark" size="lg" icon="ArrowUpRight">
                    {closingLink.label}
                  </ButtonLink>
                ) : (
                  <ButtonLink
                    to={site.cta.viewContactOptions.href}
                    variant="dark"
                    size="lg"
                    icon="ArrowRight"
                  >
                    {site.cta.viewContactOptions.label}
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

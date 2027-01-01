import { site } from "../config/site";
import { aboutContent } from "../content/about";
import { CtaBand } from "../components/ui/CtaBand";
import { Icon } from "../components/ui/Icon";
import { PageHero } from "../components/ui/PageHero";
import { SectionIntro } from "../components/ui/SectionIntro";

/** About page. Content lives in src/content/about.ts. No company facts are invented. */
export function AboutPage() {
  const { hero, story, beliefs, approach, fit, location, cta } = aboutContent;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.headline}
        intro={hero.intro}
        supporting={hero.supporting}
        chips={hero.chips}
      />

      {/* Story */}
      <section className="section-pad bg-paper" aria-labelledby="story-heading">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="reveal lg:sticky lg:top-28">
              <p className="eyebrow text-muted">{story.eyebrow}</p>
              <h2
                id="story-heading"
                className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink"
              >
                {story.heading}
              </h2>
            </div>
          </div>
          <div className="reveal space-y-5 lg:col-span-7">
            {story.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "text-lg font-medium leading-relaxed text-ink/85 sm:text-xl"
                    : "text-base leading-relaxed text-muted sm:text-lg"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section
        className="section-pad border-y border-line bg-surface"
        aria-labelledby="beliefs-heading"
      >
        <div className="container-page">
          <SectionIntro
            eyebrow={beliefs.eyebrow}
            heading={beliefs.heading}
            headingId="beliefs-heading"
            className="max-w-3xl"
          />

          <ul className="reveal mt-11 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
            {beliefs.items.map((belief, index) => (
              <li
                key={belief.title}
                className={`rounded-3xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7 ${
                  index < 2 ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <span className="icon-badge">
                  <Icon name={belief.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                  {belief.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{belief.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="section-pad bg-paper" aria-labelledby="approach-heading">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionIntro
                eyebrow={approach.eyebrow}
                heading={approach.heading}
                headingId="approach-heading"
              />
            </div>
          </div>

          <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {approach.points.map((point, index) => (
              <li key={point.title} className="reveal border-t border-line pt-6">
                <span className="font-display text-sm font-extrabold tracking-[0.08em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                  {point.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{point.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fit */}
      <section
        className="section-pad border-y border-line bg-surface"
        aria-labelledby="fit-heading"
      >
        <div className="container-page">
          <SectionIntro
            eyebrow={fit.eyebrow}
            heading={fit.heading}
            headingId="fit-heading"
            className="max-w-3xl"
          />

          <div className="reveal mt-11 grid gap-4 lg:mt-14 lg:grid-cols-2">
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <h3 className="flex items-center gap-3 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
                  <Icon name="Check" className="h-4 w-4" strokeWidth={2.6} />
                </span>
                We may be a good fit if…
              </h3>
              <ul className="mt-6 space-y-3.5">
                {fit.forYou.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                      <Icon name="Check" className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-canvas p-6 sm:p-8">
              <h3 className="flex items-center gap-3 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                  <Icon name="X" className="h-4 w-4" strokeWidth={2.4} />
                </span>
                Probably not the right fit if…
              </h3>
              <ul className="mt-6 space-y-3.5">
                {fit.notForYou.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-white text-muted">
                      <Icon name="X" className="h-3 w-3" strokeWidth={2.4} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="pb-8 pt-16 lg:pb-10 lg:pt-24" aria-labelledby="location-heading">
        <div className="container-page">
          <div className="on-dark reveal relative overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-white sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14">
            <div
              aria-hidden="true"
              className="dot-grid-light dot-fade-dark pointer-events-none absolute inset-0 opacity-45"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-7">
                <p className="eyebrow text-white/55">Where we are</p>
                <h2
                  id="location-heading"
                  className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white"
                >
                  {location.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                  {location.copy}
                </p>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end lg:w-full lg:max-w-sm">
                <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-white">
                      <Icon name="MapPin" className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="font-display text-xl font-extrabold tracking-[-0.02em] text-white">
                        {site.location.city}, {site.location.region}
                      </p>
                      <p className="text-sm text-white/60">{site.location.country}</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-white/70">
                    <li className="flex items-center gap-3">
                      <Icon name="Compass" className="h-4 w-4 shrink-0 text-accent" />
                      Working with businesses across India and beyond
                    </li>
                    <li className="flex items-center gap-3">
                      <Icon name="MessageCircle" className="h-4 w-4 shrink-0 text-accent" />
                      Most conversations happen online, at agreed times
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        heading={cta.heading}
        supporting={cta.copy}
        primary={site.cta.aboutCta}
        secondary={site.cta.startConversation}
        headingId="about-cta-heading"
      />
    </>
  );
}

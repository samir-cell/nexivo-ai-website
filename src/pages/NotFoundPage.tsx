import { Link } from "react-router-dom";
import { site } from "../config/site";
import { ButtonLink } from "../components/ui/ButtonLink";
import { Icon } from "../components/ui/Icon";

/** Branded 404 page. The prerender script writes it to dist/404.html. */
export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="not-found-heading">
      <div
        aria-hidden="true"
        className="dot-grid dot-fade-full pointer-events-none absolute inset-0 opacity-80"
      />
      <div className="container-page relative flex min-h-[68vh] flex-col items-center justify-center py-20 text-center lg:py-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Error 404
        </p>

        <div aria-hidden="true" className="mt-9 flex items-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm">
            <Icon name="Inbox" className="h-5 w-5" />
          </span>
          <span className="flow-dash h-[2px] w-10 bg-ink/20 sm:w-16" />
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-sm">
            <Icon name="Waypoints" className="h-5 w-5" />
          </span>
          <span className="w-8 border-t-2 border-dashed border-ink/25 sm:w-12" />
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-ink/25 bg-white/60 text-muted">
            <Icon name="Compass" className="h-5 w-5" />
          </span>
        </div>

        <h1
          id="not-found-heading"
          className="mt-8 max-w-3xl font-display text-[clamp(2.25rem,5.2vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.042em] text-ink"
        >
          Looks like this page took a different route.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          The page you're looking for may have moved or no longer exists.
        </p>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to={site.cta.backHome.href} variant="primary" size="lg" icon="ArrowLeft" iconPosition="left">
            {site.cta.backHome.label}
          </ButtonLink>
          <ButtonLink to={site.cta.exploreServices.href} variant="outline" size="lg" icon="ArrowRight">
            {site.cta.exploreServices.label}
          </ButtonLink>
        </div>

        <p className="mt-8 text-sm text-muted">
          Looking for something specific?{" "}
          <Link
            to="/contact/"
            className="rounded-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
          >
            Talk to us
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

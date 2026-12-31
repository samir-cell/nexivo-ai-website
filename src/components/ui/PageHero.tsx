import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { getRouteMeta } from "../../config/routes";
import { Breadcrumb } from "./Breadcrumb";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  supporting?: string;
  chips?: readonly string[];
  children?: ReactNode;
};

/** Shared opening section for every inner page. */
export function PageHero({ eyebrow, title, intro, supporting, chips, children }: PageHeroProps) {
  const { pathname } = useLocation();
  const route = getRouteMeta(pathname);
  const current = route?.label ?? eyebrow;

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="dot-grid dot-fade pointer-events-none absolute inset-0 opacity-80" />
      <div className="container-page relative pb-14 pt-8 sm:pb-18 sm:pt-10 lg:pb-24 lg:pt-12">
        <Breadcrumb current={current} />

        <div className="mt-7 max-w-5xl sm:mt-9">
          <p className="eyebrow text-muted">{eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(2.35rem,5.3vw,4.6rem)] font-extrabold leading-[1.03] tracking-[-0.042em] text-ink">
            {title}
          </h1>
        </div>

        <div className="mt-7 grid gap-7 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className={children ? "lg:col-span-7" : "lg:col-span-8"}>
            <p className="max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">{intro}</p>
            {supporting ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{supporting}</p>
            ) : null}
            {chips && chips.length > 0 ? (
              <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Highlights">
                {chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-line bg-white/75 px-3.5 py-1.5 text-sm font-medium text-ink/80"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {children ? <div className="lg:col-span-5">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

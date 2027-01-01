import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { normalizePath } from "../../config/routes";
import { site } from "../../config/site";
import { sectors } from "../../content/sectors";
import { Brand } from "../ui/Brand";
import { ButtonLink } from "../ui/ButtonLink";
import { Icon } from "../ui/Icon";

/**
 * Floating, rounded sticky header.
 * - Desktop: main navigation + Sectors dropdown + primary CTA
 * - Mobile: accessible hamburger menu
 */
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { pathname, hash } = useLocation();
  const current = normalizePath(pathname);

  const dropdownRef = useRef<HTMLLIElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string): boolean => current === normalizePath(href);

  // Add a subtle background and shadow once the page is scrolled.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close both menus after any navigation.
  useEffect(() => {
    setMobileOpen(false);
    setSectorsOpen(false);
  }, [pathname, hash]);

  // Sectors dropdown: Escape closes it and returns focus to its button.
  useEffect(() => {
    if (!sectorsOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSectorsOpen(false);
        dropdownButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSectorsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [sectorsOpen]);

  // Mobile menu: Escape closes it and returns focus; resizing to desktop closes it.
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        mobileButtonRef.current?.focus();
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 pt-3 sm:pt-4">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`rounded-full border px-3 py-2 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 ${
            scrolled
              ? "border-line bg-white/95 shadow-nav"
              : "border-line/70 bg-white/75 shadow-[0_1px_2px_rgba(23,27,46,0.03)]"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="rounded-full py-1 pl-1 pr-2">
              <Brand />
            </Link>

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-0.5 lg:flex">
              {site.nav.map((item) => {
                const active = isActive(item.href);

                if (item.hasDropdown) {
                  return (
                    <li
                      key={item.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setSectorsOpen(true)}
                      onMouseLeave={() => setSectorsOpen(false)}
                      onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                          setSectorsOpen(false);
                        }
                      }}
                    >
                      <div
                        className={`flex items-center rounded-full transition-colors ${
                          active ? "bg-ink text-white" : "text-ink/75 hover:bg-surface hover:text-ink"
                        }`}
                      >
                        <Link
                          to={item.href}
                          aria-current={active ? "page" : undefined}
                          className="rounded-full py-2 pl-3.5 pr-1 text-sm font-medium"
                        >
                          {item.label}
                        </Link>
                        <button
                          ref={dropdownButtonRef}
                          type="button"
                          aria-label="Open industries menu"
                          aria-expanded={sectorsOpen}
                          aria-controls="sectors-menu"
                          onClick={() => setSectorsOpen((open) => !open)}
                          className="rounded-full py-2 pl-1 pr-3 text-current"
                        >
                          <Icon
                            name="ChevronDown"
                            className={`h-4 w-4 transition-transform duration-200 ${sectorsOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>

                      <div
                        id="sectors-menu"
                        className={`absolute left-1/2 top-full z-50 w-[35rem] -translate-x-1/2 pt-3 ${
                          sectorsOpen ? "block" : "hidden"
                        }`}
                      >
                        <div className="rounded-3xl border border-line bg-white p-3 shadow-float">
                          <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                            Industries we work with
                          </p>
                          <ul className="grid grid-cols-2 gap-1">
                            {sectors.map((sector) => (
                              <li key={sector.slug}>
                                <Link
                                  to={`/sectors/#${sector.slug}`}
                                  onClick={() => setSectorsOpen(false)}
                                  className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                                >
                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas">
                                    <Icon name={sector.icon} className="h-4 w-4" />
                                  </span>
                                  <span>{sector.name}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-2 border-t border-line px-3 pb-1 pt-3">
                            <Link
                              to="/sectors/"
                              onClick={() => setSectorsOpen(false)}
                              className="arrow-link arrow-link--right text-sm"
                            >
                              View all industries
                              <Icon name="ArrowRight" className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                        active ? "bg-ink text-white" : "text-ink/75 hover:bg-surface hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:block">
              <ButtonLink to={site.cta.discussBusiness.href} size="sm" variant="primary">
                {site.cta.discussBusiness.label}
              </ButtonLink>
            </div>

            {/* Mobile menu button */}
            <button
              ref={mobileButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:bg-surface lg:hidden"
            >
              <Icon name={mobileOpen ? "X" : "Menu"} className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </nav>

        {/* Mobile navigation panel */}
        <div
          id="mobile-menu"
          className={`mt-2 rounded-3xl border border-line bg-white/95 p-3 shadow-float backdrop-blur-xl lg:hidden ${
            mobileOpen ? "block" : "hidden"
          }`}
        >
          <ul className="space-y-1">
            {site.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                      active ? "bg-ink text-white" : "text-ink hover:bg-surface"
                    }`}
                  >
                    {item.label}
                    <Icon name="ArrowUpRight" className="h-4 w-4 opacity-60" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-line px-1 pt-3">
            <ButtonLink
              to={site.cta.discussBusiness.href}
              className="w-full"
              icon="ArrowRight"
              onClick={() => setMobileOpen(false)}
            >
              {site.cta.discussBusiness.label}
            </ButtonLink>
            <p className="mt-3 text-center text-xs text-muted">{site.location.display}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

import { Link } from "react-router-dom";
import { contactLinks, site } from "../../config/site";
import { sectors } from "../../content/sectors";
import { services } from "../../content/services";
import { Brand } from "../ui/Brand";
import { Icon } from "../ui/Icon";

/**
 * Footer with company description, service links, sector links,
 * company links and contact details. All contact values come from
 * src/config/site.ts.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = site.social
    .map((social) => ({ ...social, href: contactLinks[social.hrefKey] }))
    .filter((social): social is typeof social & { href: string } => Boolean(social.href));

  const headingClass =
    "font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65";

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="dot-grid-light dot-fade-dark pointer-events-none absolute inset-0 opacity-35"
      />
      <div className="container-page relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex rounded-full">
              <Brand light />
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
              {site.footer.description}
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/75">
              <Icon name="MapPin" className="h-4 w-4 text-accent" />
              {site.location.display}
            </p>
            {socialLinks.length > 0 ? (
              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${social.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                  >
                    <Icon name={social.icon} className="h-[1.05rem] w-[1.05rem]" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-2">
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-5 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/#${service.slug}`}
                    className="text-sm leading-snug text-white/65 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sectors */}
          <nav aria-label="Industries" className="lg:col-span-3">
            <h2 className={headingClass}>Industries</h2>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {sectors.map((sector) => (
                <li key={sector.slug}>
                  <Link
                    to={`/sectors/#${sector.slug}`}
                    className="text-sm leading-snug text-white/65 transition-colors hover:text-white"
                  >
                    {sector.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company and contact */}
          <div className="lg:col-span-3">
            <nav aria-label="Company">
              <h2 className={headingClass}>Company</h2>
              <ul className="mt-5 space-y-2.5">
                {site.footer.companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/65 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8">
              <h2 className={headingClass}>Contact</h2>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <span className="block text-[11px] uppercase tracking-[0.12em] text-white/65">
                    Email
                  </span>
                  {contactLinks.email ? (
                    <a
                      href={contactLinks.email}
                      className="mt-0.5 inline-block break-words text-white/80 transition-colors hover:text-white"
                    >
                      {site.contact.email}
                    </a>
                  ) : (
                    <span className="mt-0.5 block break-words text-white/65">{site.contact.email}</span>
                  )}
                </li>
                <li>
                  <span className="block text-[11px] uppercase tracking-[0.12em] text-white/65">
                    Phone
                  </span>
                  {contactLinks.phone ? (
                    <a
                      href={contactLinks.phone}
                      className="mt-0.5 inline-block text-white/80 transition-colors hover:text-white"
                    >
                      {site.contact.phone}
                    </a>
                  ) : (
                    <span className="mt-0.5 block text-white/65">{site.contact.phone}</span>
                  )}
                </li>
                <li>
                  <span className="block text-[11px] uppercase tracking-[0.12em] text-white/65">
                    LinkedIn
                  </span>
                  {contactLinks.linkedin ? (
                    <a
                      href={contactLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block break-words text-white/80 transition-colors hover:text-white"
                    >
                      {site.contact.linkedinUrl.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "")}
                    </a>
                  ) : (
                    <span className="mt-0.5 block break-words text-white/65">
                      {site.contact.linkedinUrl}
                    </span>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.footer.copyrightText}
          </p>
          <p>{site.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}

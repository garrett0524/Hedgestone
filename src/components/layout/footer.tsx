import * as React from "react";
import Link from "next/link";

/* ─── Data ─── */

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Sellers", href: "/sellers" },
  { label: "Buyers", href: "/buyers" },
  { label: "Scale & Exit", href: "/scale-exit" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const servicesLinks = [
  { label: "Business Valuations", href: "/sellers" },
  { label: "Exit Planning", href: "/scale-exit" },
  { label: "Acquisitions", href: "/buyers" },
  { label: "Growth Advisory", href: "/scale-exit" },
] as const;

/* ─── Footer Column Component ─── */

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-text-secondary">
        {title}
      </h3>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
      >
        {children}
      </Link>
    </li>
  );
}

/* ─── Footer ─── */

export function Footer() {
  return (
    <footer
      className="border-t border-border-subtle bg-bg-elevated"
      role="contentinfo"
    >
      {/* ── Top grid ── */}
      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Col 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="group inline-flex flex-col leading-none">
              <span className="font-display text-base font-bold uppercase tracking-[0.25em] text-text-primary transition-colors group-hover:text-emerald-light">
                HEDGESTONE
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-text-muted">
                Private Advisory
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
              Confidential business advisory for owners navigating
              growth, acquisition, and exit with clarity and precision.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <FooterColumn title="Navigation">
            <ul className="flex flex-col gap-2.5">
              {navigationLinks.map(({ label, href }) => (
                <FooterLink key={href} href={href}>
                  {label}
                </FooterLink>
              ))}
            </ul>
          </FooterColumn>

          {/* Col 3: Services */}
          <FooterColumn title="Services">
            <ul className="flex flex-col gap-2.5">
              {servicesLinks.map(({ label, href }) => (
                <FooterLink key={label} href={href}>
                  {label}
                </FooterLink>
              ))}
            </ul>
          </FooterColumn>

          {/* Col 4: Contact */}
          <FooterColumn title="Contact">
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="mailto:contact@hedgestone.com"
                  className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
                >
                  contact@hedgestone.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+18005550199"
                  className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
                >
                  (800) 555-0199
                </a>
              </li>
            </ul>
          </FooterColumn>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="section-divider" role="separator" />

      {/* ── Bottom bar ── */}
      <div className="container-wide py-6">
        <div className="flex flex-col items-center gap-4 text-xs text-text-muted md:flex-row md:justify-between">
          {/* Left */}
          <p>&copy; 2025 Hedgestone Business Advisors. All rights reserved.</p>

          {/* Center */}
          <p className="tracking-wide">
            Confidential &middot; Discreet &middot; Operator-led
          </p>

          {/* Right */}
          <div className="flex items-center gap-3">
            <Link
              href="#"
              className="transition-colors hover:text-text-secondary"
            >
              Privacy Policy
            </Link>
            <span className="text-border-default">|</span>
            <Link
              href="#"
              className="transition-colors hover:text-text-secondary"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/* ─── Navigation items ─── */

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Sellers", href: "/sellers" },
  { label: "Buyers", href: "/buyers" },
  { label: "Scale & Exit", href: "/scale-exit" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/* ─── Navbar ─── */

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  /* Scroll detection */
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // check on mount
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll when mobile menu open */
  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* Close mobile menu on route change */
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-bg-base/90 backdrop-blur-xl border-b border-border-subtle"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav
        className="container-wide flex h-16 items-center justify-between lg:h-18"
        role="navigation"
        aria-label="Primary navigation"
      >
        {/* ── Logo ── */}
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label="Hedgestone Business Advisors - Home"
        >
          <span className="font-display text-base font-bold uppercase tracking-[0.25em] text-text-primary transition-colors group-hover:text-emerald-light sm:text-lg">
            HEDGESTONE
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-text-muted sm:text-[11px]">
            Business Advisors
          </span>
        </Link>

        {/* ── Desktop links ── */}
        <ul className="hidden items-center gap-1 lg:flex" role="menubar">
          {navLinks.map(({ label, href }) => {
            const isActive =
              href === "/"
                ? pathname === "/"
                : pathname.startsWith(href);

            return (
              <li key={href} role="none">
                <Link
                  href={href}
                  role="menuitem"
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-emerald"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ── Desktop CTA + Mobile toggle ── */}
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            asChild
            className="hidden lg:inline-flex"
          >
            <Link href="/contact">Request Valuation</Link>
          </Button>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-bg-surface hover:text-text-primary lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden border-b border-border-subtle bg-bg-base/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-wide flex flex-col gap-1 py-4">
              {navLinks.map(({ label, href }) => {
                const isActive =
                  href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(href);

                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-emerald-subtle text-text-primary"
                        : "text-text-secondary hover:bg-bg-surface hover:text-text-primary"
                    )}
                  >
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                    )}
                    {label}
                  </Link>
                );
              })}

              <div className="mt-3 border-t border-border-subtle pt-4">
                <Button variant="primary" size="md" asChild className="w-full">
                  <Link href="/contact">Request Valuation</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-espresso/95 backdrop-blur-md shadow-xl border-b border-gold/15 py-3"
          : "bg-gradient-to-b from-black/70 via-black/35 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-2xl sm:text-3xl tracking-wider text-cream group-hover:text-gold transition-colors">
            {SITE_CONFIG.studioName}
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-gold-light/80">
            Photography &amp; Cinema
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {SITE_CONFIG.navigation.map((item) => {
            const hasChildren = "children" in item && item.children;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(
                    hasChildren
                      ? `/${item.label.toLowerCase()}`
                      : item.href
                  );

            if (hasChildren && item.children) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === item.label ? null : item.label
                      )
                    }
                    className={`flex items-center gap-1.5 text-sm uppercase tracking-[0.16em] py-2 transition-colors ${
                      isActive
                        ? "text-gold"
                        : "text-cream/90 hover:text-gold"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Panel */}
                  <div
                    className={`absolute left-0 top-full pt-2 w-72 transition-all duration-300 ${
                      openDropdown === item.label
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                  >
                    <div className="bg-espresso/98 backdrop-blur-lg border border-gold/25 shadow-2xl p-2">
                      {item.children.map((sub) => {
                        const subActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-4 py-3 transition-colors ${
                              subActive
                                ? "bg-gold/15 text-gold"
                                : "text-cream/90 hover:bg-white/5 hover:text-gold"
                            }`}
                          >
                            <div className="text-xs uppercase tracking-[0.16em] font-medium">
                              {sub.label}
                            </div>
                            <div className="text-xs text-cream/60 mt-1">
                              {sub.description}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm uppercase tracking-[0.16em] py-2 transition-colors ${
                  isActive ? "text-gold" : "text-cream/90 hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="ml-2 px-5 py-2.5 border border-gold text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-espresso transition-all duration-300"
          >
            Book a Date
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-cream hover:text-gold transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-espresso/98 border-t border-gold/15 px-6 py-6 space-y-3 max-h-[82vh] overflow-y-auto">
          {SITE_CONFIG.navigation.map((item) => {
            const hasChildren = "children" in item && item.children;

            if (hasChildren && item.children) {
              const expanded = mobileExpanded === item.label;
              return (
                <div key={item.label} className="border-b border-white/10 pb-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(expanded ? null : item.label)
                    }
                    className="w-full flex items-center justify-between text-sm uppercase tracking-[0.18em] text-cream py-2"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gold transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="pl-4 pt-2 space-y-2">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`block py-2 text-xs uppercase tracking-[0.15em] ${
                            pathname === sub.href
                              ? "text-gold"
                              : "text-cream/75 hover:text-gold"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`block text-sm uppercase tracking-[0.18em] py-2 border-b border-white/10 ${
                  pathname === item.href
                    ? "text-gold"
                    : "text-cream hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3">
            <Link
              href="/contact"
              className="block text-center w-full py-3 bg-gold text-espresso text-xs uppercase tracking-[0.2em] font-semibold"
            >
              Book Your Celebration
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, NAV_ITEMS } from "@/lib/gym-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openMobileMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setMobileOpen(true);
    }
  };

  const closeMobileMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
      setMobileOpen(false);
      triggerRef.current?.focus();
    }
  };

  const handleMobileNavClick = (href: string) => {
    closeMobileMenu();
    if (href.startsWith("/#")) {
      const hash = href.slice(1);
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.location.href = href;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080808]/90 backdrop-blur-md border-b border-white/10 py-3.5"
            : "bg-gradient-to-b from-[#080808]/85 via-[#080808]/40 to-transparent py-5 lg:py-6"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Official Z Mark + Wordmark */}
          <a
            href="#home"
            aria-label="ZEALGYM — Back to top"
            className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 sm:gap-3"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-accent/40 bg-[#080808] font-display text-xl font-extrabold leading-none text-accent transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-2xl"
            >
              Z
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display whitespace-nowrap text-xl font-bold tracking-[0.06em] text-white sm:text-[1.7rem] sm:tracking-[0.08em]">
                ZEAL<span className="text-accent">GYM</span>
              </span>
              <span className="font-mono-tech text-[0.55rem] tracking-[0.26em] text-[#A0A0A0] uppercase sm:text-[0.6rem] sm:tracking-[0.28em]">
                Bengaluru
              </span>
            </span>
          </a>

          {/* Right: Desktop Nav + Prominent CTA */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-6 xl:gap-8">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className={`nav-link text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                          isActive
                            ? "text-white"
                            : "text-[#A0A0A0] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <a
              href="#memberships"
              data-magnetic="true"
              className="group inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-xs font-bold tracking-[0.18em] text-accent-ink uppercase transition-all duration-300 hover:bg-white"
            >
              <span>Join Now</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Mobile Trigger + Compact CTA */}
          <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
            <a
              href="#memberships"
              className="whitespace-nowrap bg-accent px-3 py-2 text-[0.65rem] font-bold tracking-[0.14em] text-accent-ink uppercase sm:px-3.5 sm:text-[0.7rem]"
            >
              Join Now
            </a>
            <button
              ref={triggerRef}
              type="button"
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-dialog"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#151515]/80 text-white transition-colors hover:border-accent hover:text-accent"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Native Full-Screen Modal Navigation Menu */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation-dialog"
        aria-label="Mobile Navigation"
        onClose={() => setMobileOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeMobileMenu();
          }
        }}
        className="mobile-nav-dialog"
      >
        <div className="flex h-full flex-col justify-between bg-[#080808] px-6 py-6 sm:px-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center border border-accent/40 bg-[#080808] font-display text-2xl font-extrabold leading-none text-accent"
            >
              Z
            </span>
            <button
              type="button"
              autoFocus
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-11 items-center gap-2 border border-white/20 bg-[#151515] px-4 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
            >
              <span>Close</span>
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          {/* Primary Links */}
          <nav aria-label="Mobile Primary" className="my-auto py-8">
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleMobileNavClick(item.href);
                    }}
                    className="group flex items-baseline gap-4 py-1.5"
                  >
                    <span className="font-mono-tech text-xs text-accent">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-5xl font-bold tracking-tight text-white uppercase transition-colors group-hover:text-accent sm:text-6xl">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer Meta & CTA */}
          <div className="flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-xs leading-relaxed text-[#A0A0A0]">
              <p className="font-semibold tracking-[0.18em] text-white uppercase">
                {BUSINESS_INFO.name} · {BUSINESS_INFO.city}
              </p>
              <p className="mt-1">{BUSINESS_INFO.fullAddress}</p>
            </div>
            <a
              href="#memberships"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#memberships");
              }}
              className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-4 text-xs font-bold tracking-[0.2em] text-accent-ink uppercase"
            >
              <span>Join Now</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

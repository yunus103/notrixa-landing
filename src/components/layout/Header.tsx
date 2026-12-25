"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/site/ButtonLink";
import { Container } from "@/components/site/Container";
import { Wordmark } from "@/components/site/Wordmark";
import { cn } from "@/lib/utils";
import type { LinkButton, NavItem, SanityImage as SanityImageType } from "@/types";

export interface HeaderProps {
  siteName?: string;
  logo?: SanityImageType;
  links?: NavItem[];
  loginButton?: LinkButton;
  cta?: LinkButton;
  skipLinkLabel?: string;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
// Ignore tiny scroll jitter (trackpads, iOS bounce) before toggling visibility.
const SCROLL_DELTA = 8;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Header({ siteName, logo, links = [], loginButton, cta, skipLinkLabel }: HeaderProps) {
  const pathname = usePathname();
  // Remembering the path the menu was opened on closes it automatically after navigation.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const menuOpen = openOnPath === pathname;
  const closeMenu = () => setOpenOnPath(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [scrolledAway, setScrolledAway] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const hidden = scrolledAway && !menuOpen && !focusInside;

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y <= (headerRef.current?.offsetHeight ?? 0) + SCROLL_DELTA) {
        setScrolledAway(false);
        lastY = y;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < SCROLL_DELTA) return;
      setScrolledAway(delta > 0);
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.header = hidden ? "hidden" : "shown";
  }, [hidden]);

  const onLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    window.history.replaceState(window.history.state, "", "/");
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const toggle = toggleRef.current;
    const panel = panelRef.current;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOnPath(null);
        toggle?.focus();
        return;
      }
      // Keep Tab focus inside the toggle button + menu panel while open.
      if (e.key !== "Tab" || !panel || !toggle) return;
      const items = [toggle, ...panel.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => !href.includes("#") && href !== "/" && pathname.startsWith(href);

  return (
    <>
      {skipLinkLabel && (
        <a
          href="#icerik"
          className="fixed top-3 left-3 z-[60] inline-flex min-h-11 -translate-y-[200%] items-center rounded-md bg-accent px-5 text-sm font-semibold text-on-accent focus:translate-y-0"
        >
          {skipLinkLabel}
        </a>
      )}
      <header
        ref={headerRef}
        onFocus={() => setFocusInside(true)}
        onBlur={(e) => {
          if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) setFocusInside(false);
        }}
        className={cn(
          "sticky top-0 z-50 border-b border-line bg-bg transition-transform duration-300 ease-out motion-reduce:transition-none",
          hidden && "-translate-y-full",
        )}
      >
        <Container className="flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link prefetch={false} href="/" onClick={onLogoClick} aria-label={`${siteName} ana sayfa`} className="-my-1.5 shrink-0 rounded-md py-1.5">
            <Wordmark siteName={siteName} logo={logo} priority />
          </Link>

          <nav aria-label="Ana menü" className="hidden lg:block">
            <ul className="flex items-center gap-[30px]">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    prefetch={false}
                    href={item.href}
                    target={item.openInNewTab ? "_blank" : undefined}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center whitespace-nowrap rounded-sm text-[14.5px] font-medium text-fg-muted decoration-stage-1 decoration-2 underline-offset-[7px] transition-colors hover:text-fg",
                      isActive(item.href) && "text-fg underline"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            {loginButton && <ButtonLink button={loginButton} variant="secondary" size="sm" className="hidden lg:inline-flex" current={pathname === loginButton.href} />}
            {cta && <ButtonLink button={cta} variant="primary" size="sm" className="max-lg:h-11" current={pathname === cta.href} />}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setOpenOnPath(pathname))}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              className="grid size-11 place-items-center rounded-md border-2 border-line-strong text-fg transition-colors hover:border-fg lg:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Rendered outside <header>: its transform (hide-on-scroll) would become the containing block for this fixed panel. */}
      {menuOpen && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 flex animate-in flex-col overflow-y-auto border-t border-line bg-bg duration-200 fade-in slide-in-from-top-2 lg:hidden"
        >
          <Container className="flex flex-1 flex-col py-4">
            <nav aria-label="Mobil menü" className="flex-1">
              <ul>
                {links.map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <Link
                      prefetch={false}
                      href={item.href}
                      target={item.openInNewTab ? "_blank" : undefined}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={closeMenu}
                      className="flex items-center justify-between py-4 text-2xl font-extrabold tracking-[-0.02em] text-fg"
                    >
                      {item.label}
                      <span aria-hidden className="text-base text-stage-1">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-3 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:grid-cols-2">
              {loginButton && <ButtonLink button={loginButton} variant="secondary" onClick={closeMenu} />}
              {cta && <ButtonLink button={cta} variant="primary" onClick={closeMenu} current={pathname === cta.href} />}
            </div>
          </Container>
        </div>
      )}
    </>
  );
}

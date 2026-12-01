"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SanityImage } from "@/components/ui/SanityImage";
import { ButtonLink } from "@/components/site/ButtonLink";
import { cn } from "@/lib/utils";
import type { LinkButton, NavItem, SanityImage as SanityImageType } from "@/types";

export interface HeaderProps {
  siteName?: string;
  logo?: SanityImageType;
  links?: NavItem[];
  loginButton?: LinkButton;
  cta?: LinkButton;
}

function Wordmark({ siteName, logo }: Pick<HeaderProps, "siteName" | "logo">) {
  if (logo?.asset) {
    return <SanityImage image={logo} width={320} height={80} fit="max" priority className="h-7 w-auto object-contain object-left" />;
  }
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden className="grid size-7 place-items-center rounded-[3px] bg-graphite font-mono text-sm font-semibold text-signal">
        N
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.01em]">{siteName}</span>
    </span>
  );
}

export function Header({ siteName, logo, links = [], loginButton, cta }: HeaderProps) {
  const pathname = usePathname();
  // Remembering the path the menu was opened on closes it automatically after navigation.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const menuOpen = openOnPath === pathname;
  const closeMenu = () => setOpenOnPath(null);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOnPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => !href.includes("#") && href !== "/" && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between gap-6 px-5 sm:px-8 md:px-10 xl:px-14">
        <Link href="/" aria-label={`${siteName} ana sayfa`} className="shrink-0 rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
          <Wordmark siteName={siteName} logo={logo} />
        </Link>

        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  target={item.openInNewTab ? "_blank" : undefined}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "text-[15px] text-ink-2 underline-offset-[6px] transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                    isActive(item.href) && "text-ink underline decoration-signal decoration-2"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {loginButton && <ButtonLink button={loginButton} variant="outline" size="sm" className="hidden sm:inline-flex" />}
          {cta && <ButtonLink button={cta} variant="primary" size="sm" className="hidden sm:inline-flex" />}
          <button
            type="button"
            onClick={() => (menuOpen ? closeMenu() : setOpenOnPath(pathname))}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            className="grid size-10 place-items-center rounded-[3px] border border-ink lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 flex flex-col overflow-y-auto border-t border-ink bg-paper lg:hidden">
          <nav aria-label="Mobil menü" className="flex-1">
            <ul>
              {links.map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <Link
                    href={item.href}
                    target={item.openInNewTab ? "_blank" : undefined}
                    onClick={closeMenu}
                    className="flex items-center justify-between px-5 py-4 text-2xl font-medium tracking-[-0.01em] sm:px-8"
                  >
                    {item.label}
                    <span aria-hidden className="font-mono text-base text-ink-2">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3 border-t border-ink p-5 sm:grid-cols-2 sm:p-8">
            {loginButton && <ButtonLink button={loginButton} variant="outline" arrow onClick={closeMenu} />}
            {cta && <ButtonLink button={cta} variant="primary" arrow onClick={closeMenu} />}
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House } from "lucide-react";
import { JsonLd, breadcrumbListJsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";
import { BreadcrumbItem } from "@/types";

const ROUTE_LABELS: Record<string, string> = {
  hakkimizda: "Hakkımızda",
  hizmetler: "Hizmetlerimiz",
  projeler: "Projelerimiz",
  blog: "Blog",
  iletisim: "İletişim",
  demo: "Demo",
};

function formatSlugToLabel(slug: string): string {
  try {
    const decoded = decodeURIComponent(slug).trim().toLowerCase();
    if (ROUTE_LABELS[decoded]) {
      return ROUTE_LABELS[decoded];
    }
    return decoded
      .replace(/[-_]+/g, " ")
      .split(" ")
      .filter(Boolean)
      .map((word) => word.charAt(0).toLocaleUpperCase("tr-TR") + word.slice(1))
      .join(" ");
  } catch {
    return slug;
  }
}

const linkClass = "rounded-sm py-1 transition-colors hover:text-fg";

export function Breadcrumbs({ items, className }: { items?: BreadcrumbItem[]; className?: string }) {
  const pathname = usePathname();

  // Without explicit items, derive the trail from the current path.
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const paths = pathname.split("/").filter(Boolean);
    return paths.map((path, index) => ({
      label: formatSlugToLabel(path),
      href: `/${paths.slice(0, index + 1).join("/")}`,
      active: index === paths.length - 1,
    }));
  };

  const breadcrumbs = items || generateBreadcrumbs();

  if (pathname === "/") return null;

  return (
    <>
      <JsonLd data={breadcrumbListJsonLd(breadcrumbs)} />
      <nav aria-label="Sayfa konumu" className={cn("text-sm text-fg-faint", className)}>
        <ol className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          <li className="flex items-center">
            <Link href="/" prefetch={false} className={cn(linkClass, "-m-3 flex items-center p-3")}>
              <House aria-hidden className="size-4" />
              <span className="sr-only">Ana sayfa</span>
            </Link>
          </li>
          {breadcrumbs.map((crumb) => (
            <li key={crumb.href} className="flex min-w-0 items-center gap-2.5">
              <span aria-hidden className="h-3.5 w-px rotate-[20deg] bg-line-strong" />
              {crumb.active ? (
                <span aria-current="page" className="max-w-[22ch] truncate text-fg-muted sm:max-w-[40ch]" title={crumb.label}>
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} prefetch={false} className={cn(linkClass, "max-w-[18ch] truncate")} title={crumb.label}>
                  {crumb.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/site/Container";
import { ButtonLink, buttonStyles } from "@/components/site/ButtonLink";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: "Sayfa bulunamadı", noIndex: true });
}

// Rendered outside the (site) layout, so it brings its own header and footer.
export default async function NotFound() {
  const data = await getLayoutData();
  const settings = data?.settings;
  const navLinks = (data?.navigation?.headerLinks ?? []).filter((link) => link.href);

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-bg text-fg">
      <Header
        siteName={settings?.siteName}
        logo={settings?.logo}
        links={data?.navigation?.headerLinks}
        loginButton={settings?.loginButton}
        cta={settings?.headerCta}
      />
      <main className="relative isolate flex flex-1 items-center overflow-hidden bg-spot">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-size-[64px_64px] bg-position-[center_top] [mask-image:radial-gradient(60%_70%_at_50%_30%,#000_10%,transparent_75%)]"
        />
        <Container className="py-[clamp(64px,10vw,140px)]">
          <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
            <div className="relative grid w-full place-items-center py-[clamp(24px,5vw,56px)]">
              {/* Decorative numeral behind the heading; the heading carries the meaning. */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 grid place-items-center bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.01))] bg-clip-text font-mono text-[clamp(120px,24vw,240px)] leading-none font-semibold tracking-[-0.06em] text-transparent select-none"
              >
                404
              </span>
              <h1 className="text-chrome relative pb-[0.08em] text-[clamp(34px,5vw,60px)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">
              Aradığınız sayfayı bulamadık
            </h1>
            </div>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">
              Adres değişmiş ya da sayfa kaldırılmış olabilir. Ana sayfadan devam edebilir veya aşağıdaki bağlantılardan birini kullanabilirsiniz.
            </p>
            <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link href="/" className={buttonStyles({ size: "lg" })}>
                Ana sayfaya dönün
              </Link>
              {settings?.headerCta?.href && <ButtonLink button={settings.headerCta} variant="secondary" size="lg" arrow />}
            </div>

            {navLinks.length > 0 && (
              <nav aria-label="Sayfalar" className="mt-12 w-full border-t border-line pt-8">
                <ul className="flex flex-wrap justify-center gap-2">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-sm text-fg-muted transition-colors hover:border-white/25 hover:text-fg"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </Container>
      </main>
      <Footer settings={settings} navigation={data?.navigation} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/site/Container";
import { ButtonLink, buttonStyles } from "@/components/site/ButtonLink";
import { RubberStamp } from "@/components/site/RubberStamp";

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
      <main className="band-signal flex flex-1 items-center overflow-x-clip bg-bg text-fg">
        <Container className="grid gap-14 py-[clamp(56px,9vw,128px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
          <div>
            <h1 className="type-h1 max-w-[14ch] text-fg">Aradığınız sayfayı bulamadık</h1>
            <p className="type-lead mt-6 max-w-[48ch] text-fg-muted">
              Adres değişmiş ya da sayfa kaldırılmış olabilir. Ana sayfadan devam edebilir veya aşağıdaki bağlantılardan birini kullanabilirsiniz.
            </p>
            <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <Link href="/" className={buttonStyles({ size: "lg" })}>
                Ana sayfaya dönün
              </Link>
              {settings?.headerCta?.href && <ButtonLink button={settings.headerCta} variant="secondary" size="lg" />}
            </div>

            {navLinks.length > 0 && (
              <nav aria-label="Sayfalar" className="mt-12 border-t-2 border-fg pt-6">
                <ul className="flex flex-wrap gap-x-6 gap-y-1">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center rounded-sm text-[15px] font-semibold text-fg underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-current"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {/* The undeliverable parcel: a shipping label for the missing page, stamped "Bulunamadı" in ink. Decorative. */}
          <div aria-hidden className="relative mr-2 max-w-[520px] rotate-[-1.5deg] rounded-[4px] border-[1.5px] border-ink bg-surface-2 shadow-[8px_8px_0_0_var(--ink)] lg:justify-self-end">
            <div className="flex h-11 items-center justify-between rounded-t-[2px] bg-ink px-5">
              <span className="type-stamp text-[13px] text-signal">Kargo etiketi</span>
              <span className="font-mono text-[13px] text-label tabular-nums">#404</span>
            </div>
            <div className="border-b-[1.5px] border-dashed border-line-strong px-5 py-5">
              <p className="text-[12px] text-fg-faint">Alıcı</p>
              <p className="mt-1 text-[clamp(24px,2.4vw,32px)] leading-none font-extrabold tracking-[-0.02em] [font-stretch:108%]">Aradığınız sayfa</p>
            </div>
            <div className="px-5 py-5">
              <p className="text-[12px] text-fg-faint">Adres</p>
              <p className="mt-1 font-mono text-[clamp(56px,9vw,104px)] leading-none font-semibold tracking-[-0.04em] text-fg-faint tabular-nums">404</p>
            </div>
            <RubberStamp tone="ink" size="lg" rotate={-9} className="absolute -right-2.5 bottom-[22%] border-[5px] px-3 py-1.5 text-[18px] mix-blend-multiply sm:right-[6%] sm:bottom-[18%] sm:border-[7px] sm:px-4 sm:py-2 sm:text-[clamp(26px,3vw,36px)]">
              Bulunamadı
            </RubberStamp>
          </div>
        </Container>
      </main>
      <Footer settings={settings} navigation={data?.navigation} />
    </div>
  );
}

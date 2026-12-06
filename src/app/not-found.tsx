import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/site/Container";
import { ButtonLink, buttonStyles } from "@/components/site/ButtonLink";
import { Station } from "@/components/site/Station";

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
      <main className="flex flex-1 items-center overflow-x-clip bg-bg text-fg">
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

          {/* The missing page as a route that ends nowhere: a carmine line stopping at an unreachable station. Decorative. */}
          <div aria-hidden className="max-w-[520px] rounded-lg border border-line-strong bg-surface-2 lg:justify-self-end">
            <div className="flex h-11 items-center justify-between border-b border-line px-5">
              <span className="text-[13px] font-semibold text-fg-muted">Kargo etiketi</span>
              <span className="font-mono text-[13px] text-fg-muted tabular-nums">#404</span>
            </div>
            <div className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-4 px-5 py-6">
              <div className="flex flex-col items-center">
                <Station stage={3} kind="stop" reached />
                <span className="my-1 w-[2px] flex-1 bg-stage-3" />
                <Station stage={3} kind="terminal" />
              </div>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-[12px] text-fg-faint">Alıcı</p>
                  <p className="mt-1 text-[clamp(24px,2.4vw,32px)] leading-none font-extrabold tracking-[-0.02em]">Aradığınız sayfa</p>
                </div>
                <div>
                  <p className="text-[12px] text-fg-faint">Adres</p>
                  <p className="mt-1 text-[clamp(56px,9vw,104px)] leading-none font-extrabold tracking-[-0.04em] text-fg-faint tabular-nums">404</p>
                  <span className="status-chip mt-3 text-stage-3">Bulunamadı</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer settings={settings} navigation={data?.navigation} />
    </div>
  );
}

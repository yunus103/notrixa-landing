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
      <main className="flex flex-1 items-center">
        <Container className="py-[clamp(64px,10vw,140px)]">
          <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
            <p aria-hidden className="font-mono text-[clamp(88px,14vw,120px)] leading-none font-semibold tracking-[-0.04em] text-fg-faint">404</p>
            <h1 className="mt-6 text-[clamp(34px,4vw,52px)] leading-[1.06] font-semibold tracking-[-0.022em] text-balance">Aradığınız sayfayı bulamadık</h1>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">
              Adres değişmiş ya da sayfa kaldırılmış olabilir. Ana sayfadan devam edebilir veya aşağıdaki bağlantılardan birini kullanabilirsiniz.
            </p>
            <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link href="/" className={buttonStyles({ size: "lg" })}>
                Ana sayfaya dönün
              </Link>
              {settings?.headerCta?.href && <ButtonLink button={settings.headerCta} variant="secondary" size="lg" />}
            </div>

            {navLinks.length > 0 && (
              <nav aria-label="Sayfalar" className="mt-12 w-full border-t border-line pt-8">
                <ul className="flex flex-wrap justify-center gap-2">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex h-10 items-center rounded-md border border-line px-4 text-sm text-fg-muted transition-colors hover:bg-surface-3 hover:text-fg"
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

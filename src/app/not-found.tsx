import type { Metadata } from "next";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/site/MotionProvider";
import SiteNotFound from "./(site)/not-found";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: "Sayfa bulunamadı", noIndex: true });
}

// Unmatched URLs render outside the (site) layout, so this one brings its own header and footer.
export default async function NotFound() {
  const data = await getLayoutData();
  const settings = data?.settings;

  return (
    <MotionProvider>
      <div className="flex min-h-dvh flex-col overflow-x-clip bg-bg text-fg">
        <Header
          siteName={settings?.siteName}
          logo={settings?.logo}
          links={data?.navigation?.headerLinks}
          loginButton={settings?.loginButton}
          cta={settings?.headerCta}
          skipLinkLabel={settings?.skipLinkLabel}
        />
        <main id="icerik" tabIndex={-1} className="flex flex-1 items-center">
          <SiteNotFound />
        </main>
        <Footer settings={settings} navigation={data?.navigation} />
      </div>
    </MotionProvider>
  );
}

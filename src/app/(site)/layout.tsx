import { getLayoutData } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { MotionProvider } from "@/components/site/MotionProvider";
import { PageviewTracker } from "@/components/tracking/PageviewTracker";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const data = await getLayoutData();
  const settings = data?.settings;

  return (
    <MotionProvider>
      <PageviewTracker />
      <div className="flex min-h-dvh flex-col overflow-x-clip bg-bg text-fg">
        <Header
          siteName={settings?.siteName}
          logo={settings?.logo}
          links={data?.navigation?.headerLinks}
          loginButton={settings?.loginButton}
          cta={settings?.headerCta}
          skipLinkLabel={settings?.skipLinkLabel}
        />
        <main id="icerik" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer settings={settings} navigation={data?.navigation} />
        {settings?.contactInfo?.whatsappNumber && (
          <WhatsAppButton number={settings.contactInfo.whatsappNumber} />
        )}
        <CookieBanner
          banner={settings?.cookieBanner}
          avoidFloatingButton={Boolean(settings?.contactInfo?.whatsappNumber)}
        />
      </div>
    </MotionProvider>
  );
}

import { getLayoutData } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const data = await getLayoutData();
  const settings = data?.settings;

  return (
    <>
      <Header
        siteName={settings?.siteName}
        logo={settings?.logo}
        links={data?.navigation?.headerLinks}
        loginButton={settings?.loginButton}
        cta={settings?.headerCta}
      />
      <main>{children}</main>
      <Footer settings={settings} navigation={data?.navigation} />
      {settings?.contactInfo?.whatsappNumber && <WhatsAppButton number={settings.contactInfo.whatsappNumber} />}
    </>
  );
}

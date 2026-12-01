import type { PortableTextBlock } from "@portabletext/react";

/**
 * Global TypeScript interfaces for Sanity documents and models.
 * Ensures strict typing, autocomplete, and zero warnings in IDE.
 */

export interface SanityImage {
  asset: {
    _ref?: string;
    _id?: string;
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: {
        width: number;
        height: number;
        aspectRatio: number;
      };
    };
  };
  alt?: string;
  hotspot?: { x: number; y: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface SanitySlug {
  current: string;
  _type?: "slug";
}

export interface BlogCategory {
  _id: string;
  title: string;
  slug: SanitySlug;
}

export interface BlogPost {
  _id?: string;
  _createdAt?: string;
  _updatedAt?: string;
  title: string;
  slug: SanitySlug;
  excerpt?: string;
  publishedAt?: string;
  category?: BlogCategory;
  mainImage?: SanityImage;
  body?: PortableTextBlock[];
  seoTags?: string[];
  seo?: SeoSettings;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  address?: string;
  whatsappNumber?: string;
  mapIframe?: string;
}

export interface SiteSettings {
  siteName: string;
  siteTagline?: string;
  logo?: SanityImage;
  logoHeight?: number;
  favicon?: { asset: { url: string } };
  contactInfo?: ContactInfo;
  socialLinks?: SocialLink[];
  gaId?: string;
  gtmId?: string;
  googleSearchConsoleId?: string;
  loginButton?: LinkButton;
  headerCta?: LinkButton;
  footerText?: string;
  cookieBanner?: CookieBanner;
  defaultSeo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  defaultOgImage?: SanityImage;
}

export interface NavItem {
  label: string;
  href: string;
  openInNewTab?: boolean;
  subLinks?: NavItem[];
}

export interface Navigation {
  headerLinks?: NavItem[];
  footerLinks?: NavItem[];
}

export interface Service {
  _id?: string;
  _createdAt?: string;
  _updatedAt?: string;
  title: string;
  slug: SanitySlug;
  mainImage?: SanityImage;
  body?: PortableTextBlock[];
  seo?: SeoSettings;
}

export interface Project {
  _id?: string;
  _createdAt?: string;
  _updatedAt?: string;
  title: string;
  slug: SanitySlug;
  mainImage?: SanityImage;
  body?: PortableTextBlock[];
  seo?: SeoSettings;
}

export interface CtaLink {
  linkType: "internal" | "manual";
  manual?: string;
  internal?: {
    _type: string;
    slug?: string;
  };
}

export interface SeoSettings {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImage;
  canonicalUrl?: string;
  noIndex?: boolean;
}

export interface BasePage {
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: SanityImage;
  seo?: SeoSettings;
}

export interface AboutPage extends BasePage {
  pageTitle: string;
  pageSubtitle?: string;
  body?: PortableTextBlock[];
  mainImage?: SanityImage;
}

export interface ContactPage extends BasePage {
  pageTitle: string;
  pageSubtitle?: string;
  showForm?: boolean;
  formTitle?: string;
  successMessage?: string;
  contactInfo?: SiteSettings["contactInfo"];
}

export interface InnerPageWithCta extends BasePage {
  pageTitle: string;
  pageSubtitle?: string;
  ctaLabel?: string;
  ctaLink?: string;
}

export type BlogPage = InnerPageWithCta;
export type ServicesPage = InnerPageWithCta;
export type ProjectsPage = InnerPageWithCta;

export interface LinkButton {
  label: string;
  href: string;
}

export interface CookieBanner {
  text?: string;
  acceptLabel?: string;
  rejectLabel?: string;
  policyLink?: LinkButton;
}

export type Tone = "neutral" | "ok" | "warn" | "bad";

export interface TitleDescription {
  _key: string;
  title: string;
  description?: string;
}

interface Section {
  enabled?: boolean;
  title: string;
  intro?: string;
}

export interface HeroSection {
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  primaryButton?: LinkButton;
  secondaryButton?: LinkButton;
  integrationsLabel?: string;
}

export interface StatsSection {
  enabled?: boolean;
  items?: { _key: string; value: string; label: string }[];
  footnote?: string;
}

export interface ProblemSection extends Section {
  costs?: TitleDescription[];
  causes?: string[];
}

export interface ScenarioEvent {
  _key: string;
  stage: 1 | 2 | 3;
  time: string;
  text: string;
  tag?: string;
  tone?: Tone;
}

export interface Scenario {
  _key: string;
  title: string;
  summary?: string;
  orderNo?: string;
  orderTotal?: string;
  carrier?: string;
  events?: ScenarioEvent[];
  result?: string;
  resultTone?: Tone;
}

export interface HowItWorksSection extends Section {
  stages?: TitleDescription[];
  scenariosIntro?: string;
  storeTitle?: string;
  storeText?: string;
  storeTags?: string[];
}

export interface PanelSection extends Section {
  screens?: { _key: string; title: string; description?: string; image?: SanityImage }[];
  metricsTitle?: string;
  metrics?: TitleDescription[];
  metricsFootnote?: string;
}

export interface Integration {
  _key: string;
  name: string;
  status?: "live" | "soon";
  logo?: SanityImage;
}

export interface SetupSection extends Section {
  steps?: TitleDescription[];
  integrationsTitle?: string;
  integrations?: Integration[];
  carriersTitle?: string;
  carriers?: string[];
  carriersNote?: string;
}

export interface ReferencesSection extends Section {
  items?: { _key: string; brand: string; logo?: SanityImage; quote?: string; person?: string; role?: string }[];
}

export interface SecuritySection extends Section {
  items?: TitleDescription[];
}

export interface PricingSection extends Section {
  priceLabel?: string;
  price?: string;
  priceNote?: string;
  includes?: string[];
  notes?: string;
  button?: LinkButton;
}

export interface FaqSection extends Section {
  items?: { _key: string; question: string; answer: string }[];
}

export interface FinalCtaSection extends Section {
  text?: string;
  primaryButton?: LinkButton;
  secondaryButton?: LinkButton;
}

export interface BlogPreviewSection extends Section {
  featuredPosts?: BlogPost[];
}

export interface HomePage {
  hero?: HeroSection;
  stats?: StatsSection;
  problem?: ProblemSection;
  howItWorks?: HowItWorksSection;
  panel?: PanelSection;
  setup?: SetupSection;
  references?: ReferencesSection;
  security?: SecuritySection;
  pricing?: PricingSection;
  faq?: FaqSection;
  finalCta?: FinalCtaSection;
  blog?: BlogPreviewSection;
  seo?: SeoSettings;
}

export interface DemoFormLabels {
  nameLabel: string;
  companyLabel: string;
  phoneLabel: string;
  emailLabel: string;
  platformLabel: string;
  platformOptions?: string[];
  ordersLabel: string;
  ordersOptions?: string[];
  carrierLabel: string;
  carrierPlaceholder: string;
  messageLabel: string;
  consentText: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  errorMessage: string;
}

export interface DemoPage {
  title: string;
  intro?: string;
  pointsTitle?: string;
  points?: string[];
  form?: DemoFormLabels;
  seo?: SeoSettings;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
  active?: boolean;
}

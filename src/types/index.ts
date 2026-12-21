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
  /** Computed in GROQ from the body text length. */
  readingMinutes?: number;
  seoTags?: string[];
  seo?: SeoSettings;
}

export interface LegalPage {
  title: string;
  slug: SanitySlug;
  summary?: string;
  version?: string;
  updatedAt?: string;
  body?: PortableTextBlock[];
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
  favicon?: { asset: { url: string } };
  contactInfo?: ContactInfo;
  socialLinks?: SocialLink[];
  gaId?: string;
  gtmId?: string;
  metaPixelId?: string;
  googleSearchConsoleId?: string;
  loginButton?: LinkButton;
  headerCta?: LinkButton;
  footerText?: string;
  skipLinkLabel?: string;
  cookieBanner?: CookieBanner;
  legalLabels?: { versionLabel?: string; updatedLabel?: string; otherDocsTitle?: string };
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
  legalLinks?: NavItem[];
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
  missionTitle?: string;
  missionText?: string;
  storyTitle?: string;
  body?: PortableTextBlock[];
  mainImage?: SanityImage;
  valuesTitle?: string;
  values?: TitleDescription[];
  teamTitle?: string;
  teamText?: string;
  team?: { _key: string; name: string; role?: string; photo?: SanityImage }[];
}

export interface ContactFormLabels extends FormMessages {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
}

export interface ContactPage extends BasePage {
  pageTitle: string;
  pageSubtitle?: string;
  infoLabels?: {
    emailLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
  };
  demoText?: string;
  demoButton?: LinkButton;
  showForm?: boolean;
  formTitle?: string;
  successMessage?: string;
  form?: ContactFormLabels;
  contactInfo?: SiteSettings["contactInfo"];
}

export interface InnerPageWithCta extends BasePage {
  pageTitle: string;
  pageSubtitle?: string;
  ctaLabel?: string;
  ctaLink?: string;
}

export interface BlogPage extends InnerPageWithCta {
  allLabel?: string;
  filterLabel?: string;
  emptyTitle?: string;
  emptyText?: string;
  readingTimeSuffix?: string;
  backLabel?: string;
  relatedTitle?: string;
  tagsLabel?: string;
}
export type ServicesPage = InnerPageWithCta;
export type ProjectsPage = InnerPageWithCta;

export interface LinkButton {
  label: string;
  href: string;
}

export interface CookieBanner {
  title?: string;
  text?: string;
  settingsLabel?: string;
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
  sampleDataNote?: string;
}

export interface StatsSection {
  enabled?: boolean;
  items?: { _key: string; value: string; label: string }[];
  footnote?: string;
}

export interface CalculatorInput {
  label: string;
  hint?: string;
  unit?: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
}

export interface CalculatorCostInput extends CalculatorInput {
  legendLabel: string;
}

// Input configs are optional here because an editor can clear them; the section
// narrows to CalculatorSection before rendering the calculator.
export interface ProblemSection extends Section {
  outboundShipping?: CalculatorCostInput;
  returnShipping?: CalculatorCostInput;
  codFee?: CalculatorCostInput;
  adCost?: CalculatorCostInput;
  operations?: CalculatorCostInput;
  monthlyOrders?: CalculatorInput;
  returnRate?: CalculatorInput;
  perReturnLabel: string;
  resultStamp?: string;
  breakdownLabel: string;
  monthlyLabel: string;
  yearlyLabel: string;
  detailsLabel?: string;
  resultCta?: LinkButton;
  footnote?: string;
}

export type CalculatorCostKey = "outboundShipping" | "returnShipping" | "codFee" | "adCost" | "operations";
export type CalculatorInputKey = CalculatorCostKey | "monthlyOrders" | "returnRate";
export type CalculatorSection = ProblemSection & Required<Pick<ProblemSection, CalculatorInputKey>>;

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
  showScenarios?: boolean;
  scenariosTitle?: string;
  scenariosIntro?: string;
  storeTitle?: string;
  storeText?: string;
  storeTags?: string[];
}

export interface PanelSection extends Section {
  screens?: { _key: string; title: string; description?: string; image?: SanityImage }[];
  metricsTitle?: string;
  sampleNote?: string;
  metrics?: (TitleDescription & { formula?: string })[];
  metricsFootnote?: string;
}

export interface Integration {
  _key: string;
  name: string;
  status?: "live" | "soon";
  logo?: SanityImage;
  keepWhiteDetails?: boolean;
}

export interface Carrier {
  _key: string;
  name: string;
  logo?: SanityImage;
}

export interface SetupSection extends Section {
  steps?: TitleDescription[];
  setupNote?: string;
  integrationsTitle?: string;
  integrations?: Integration[];
  carriersTitle?: string;
  carriers?: Carrier[];
  carriersNote?: string;
  soonLabel?: string;
}

export interface ComparisonRow {
  _key: string;
  label: string;
  inHouse: string;
  notrixa: string;
}

export interface ComparisonSection extends Section {
  columnLabels?: { criterion?: string; inHouse: string; notrixa: string };
  stamp?: string;
  rows?: ComparisonRow[];
  footnote?: string;
}

export interface ReferencesSection extends Section {
  items?: { _key: string; brand: string; logo?: SanityImage; quote?: string; person?: string; role?: string }[];
}

export interface SecuritySection extends Section {
  items?: TitleDescription[];
}

export interface PricingSection extends Section {
  showPrice?: boolean;
  hiddenPriceTitle?: string;
  hiddenPriceText?: string;
  priceLabel?: string;
  price?: string;
  priceNote?: string;
  includes?: string[];
  notes?: string;
  button?: LinkButton;
}

export interface FaqSection extends Section {
  contactButton?: LinkButton;
  showAllLabel?: string;
  items?: { _key: string; question: string; answer: string }[];
}

export interface FinalCtaSection extends Section {
  text?: string;
  primaryButton?: LinkButton;
  secondaryButton?: LinkButton;
  /** Contains a {yearly} placeholder for the visitor's calculated yearly loss. */
  calcLine?: string;
}

export interface BlogPreviewSection extends Section {
  allPostsButton?: LinkButton;
  featuredPosts?: BlogPost[];
}

export interface HomePage {
  hero?: HeroSection;
  stats?: StatsSection;
  problem?: ProblemSection;
  howItWorks?: HowItWorksSection;
  panel?: PanelSection;
  setup?: SetupSection;
  comparison?: ComparisonSection;
  references?: ReferencesSection;
  security?: SecuritySection;
  pricing?: PricingSection;
  faq?: FaqSection;
  finalCta?: FinalCtaSection;
  blog?: BlogPreviewSection;
  seo?: SeoSettings;
}

/** Consent, submit-state and validation texts shared by the demo and contact forms. */
export interface FormMessages {
  consentText: string;
  consentLink?: LinkButton;
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  errorMessage: string;
  retryLabel: string;
  rateLimitMessage: string;
  errorRequired: string;
  errorEmail: string;
  errorPhone: string;
  errorTooShort: string;
  errorTooLong: string;
  errorConsent: string;
}

export interface DemoFormLabels extends FormMessages {
  nameLabel: string;
  namePlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  storeUrlLabel: string;
  storeUrlPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  phoneHint: string;
  emailLabel: string;
  emailPlaceholder: string;
  selectPlaceholder: string;
  platformLabel: string;
  platformOptions?: string[];
  ordersLabel: string;
  ordersOptions?: string[];
  carrierLabel: string;
  carrierHint: string;
  carrierOptions?: string[];
  messageLabel: string;
  messagePlaceholder: string;
  successMessage: string;
  errorSelect: string;
}

export interface DemoPage {
  title: string;
  intro?: string;
  responseNote?: string;
  flowTitle?: string;
  previewTitle?: string;
  previewItems?: string[];
  calcCard?: {
    title: string;
    yearlyLabel: string;
    monthlyLabel: string;
    note?: string;
    promptText?: string;
    promptLabel?: string;
    ordersLabel?: string;
    returnRateLabel?: string;
  };
  form?: DemoFormLabels;
  seo?: SeoSettings;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
  active?: boolean;
}

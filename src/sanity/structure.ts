import type { StructureBuilder, StructureResolver } from "sanity/structure";
import type { ComponentType } from "react";
import {
  Home,
  CalendarCheck,
  Mail,
  Newspaper,
  FileText,
  Tags,
  Settings,
  Menu,
  EyeOff,
  Info,
  Wrench,
  Briefcase,
  Scale,
} from "lucide-react";

const singleton = (S: StructureBuilder, id: string, title: string, icon: ComponentType) =>
  S.listItem()
    .title(title)
    .id(id)
    .icon(icon)
    .schemaType(id)
    .child(S.document().schemaType(id).documentId(id).title(title));

// Order follows how often an editor needs each item: pages first, settings last,
// and pages that are currently not linked from the site are tucked away.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("İçerik")
    .items([
      singleton(S, "homePage", "Ana Sayfa", Home),
      singleton(S, "demoPage", "Demo Sayfası", CalendarCheck),
      singleton(S, "contactPage", "İletişim Sayfası", Mail),
      S.divider(),
      S.listItem()
        .title("Blog")
        .icon(Newspaper)
        .child(
          S.list()
            .title("Blog")
            .items([
              S.documentTypeListItem("blogPost").title("Yazılar").icon(FileText),
              S.documentTypeListItem("blogCategory").title("Kategoriler").icon(Tags),
              singleton(S, "blogPage", "Blog sayfası ayarları", Settings),
            ])
        ),
      S.divider(),
      singleton(S, "siteSettings", "Site Ayarları", Settings),
      singleton(S, "navigation", "Menüler", Menu),
      S.documentTypeListItem("legalPage").title("Yasal metinler").icon(Scale),
      S.divider(),
      S.listItem()
        .title("Sitede görünmeyen sayfalar")
        .icon(EyeOff)
        .child(
          S.list()
            .title("Sitede görünmeyen sayfalar")
            .items([
              singleton(S, "aboutPage", "Hakkımızda", Info),
              singleton(S, "servicesPage", "Hizmetler sayfası", Wrench),
              S.documentTypeListItem("service").title("Hizmetler").icon(Wrench),
              singleton(S, "projectsPage", "Projeler sayfası", Briefcase),
              S.documentTypeListItem("project").title("Projeler").icon(Briefcase),
            ])
        ),
    ]);

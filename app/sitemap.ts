import type { MetadataRoute } from "next";
import { components } from "@/content/components";
import { site } from "@/content/site";
import { langs } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const home = langs.map((lang) => ({
    url: `${site.url}/${lang}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 1,
  }));
  const detail = langs.flatMap((lang) =>
    components.map((c) => ({
      url: `${site.url}/${lang}/components/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  );
  return [...home, ...detail];
}
